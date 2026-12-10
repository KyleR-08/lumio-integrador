import { useState, useEffect } from "react";
import TarjetaImagen from "../moleculas/TarjetaImagen.jsx";
import { pedir } from "../api.js";

function ImagenesRelacionadas({ imagen, alAbrir, idsGuardados, alGuardar }) {
    const [relacionadas, setRelacionadas] = useState([]);

    useEffect(() => {
        let vigente = true;
        pedir("/api/imagenes/?categoria_id=" + imagen.categoria_id)
            .then((respuesta) => respuesta.json())
            .then((lista) => {
                if (vigente && Array.isArray(lista)) {
                    setRelacionadas(lista.filter((item) => item.id !== imagen.id).slice(0, 4));
                }
            })
            .catch(() => {
                if (vigente) setRelacionadas([]);
            });
        return () => {
            vigente = false;
        };
    }, [imagen]);

    if (relacionadas.length === 0) {
        return null;
    }

    return (
        <section>
            <h2 className="mt-10 mb-4 text-xl font-bold">Más de {imagen.categoria_nombre}</h2>
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {relacionadas.map((item) => (
                    <TarjetaImagen
                        key={item.id}
                        imagen={item}
                        alAbrir={alAbrir}
                        guardada={idsGuardados ? idsGuardados.includes(item.id) : false}
                        alGuardar={alGuardar}
                    />
                ))}
            </ul>
        </section>
    );
}

export default ImagenesRelacionadas;
