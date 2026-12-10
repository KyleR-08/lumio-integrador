import { useState, useEffect } from "react";
import BuscadorImagenes from "../moleculas/BuscadorImagenes.jsx";
import FiltroCategorias from "../organismos/FiltroCategorias.jsx";
import Galeria from "../organismos/Galeria.jsx";
import useConsulta from "../hooks/useConsulta.js";

function GaleriaPage({ alAbrir, idsGuardados, alGuardar }) {
    const [categoriaActual, setCategoriaActual] = useState("");
    const [texto, setTexto] = useState("");
    const [busqueda, setBusqueda] = useState("");

    useEffect(() => {
        const temporizador = setTimeout(() => {
            setBusqueda(texto);
        }, 400);
        return () => clearTimeout(temporizador);
    }, [texto]);

    let ruta = "/api/imagenes/?buscar=" + encodeURIComponent(busqueda);
    if (categoriaActual) {
        ruta = ruta + "&categoria_id=" + categoriaActual;
    }
    const { datos: categorias } = useConsulta("/api/categorias/");
    const { datos: imagenes, cargando, error } = useConsulta(ruta);

    function elegirCategoria(id) {
        setCategoriaActual(id);
    }

    function buscar() {
        setBusqueda(texto);
    }

    return (
        <main className="max-w-6xl mx-auto px-4 pt-6 pb-24">
            <h1 className="mb-2 text-3xl font-extrabold">Descubre lo visual</h1>
            <p className="text-gris">Colección curada de la comunidad Lumio.</p>
            <BuscadorImagenes
                texto={texto}
                alCambiar={(e) => setTexto(e.target.value)}
                alBuscar={buscar}
            />
            <FiltroCategorias
                categorias={categorias}
                categoriaActual={categoriaActual}
                alElegir={elegirCategoria}
            />
            <Galeria
                imagenes={imagenes}
                cargando={cargando}
                error={error}
                alAbrir={alAbrir}
                idsGuardados={idsGuardados}
                alGuardar={alGuardar}
            />
        </main>
    );
}

export default GaleriaPage;
