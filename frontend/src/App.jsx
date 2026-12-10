import { useState, useEffect } from "react";
import Header from "./organismos/Header.jsx";
import Dock from "./organismos/Dock.jsx";
import Footer from "./organismos/Footer.jsx";
import LoginPage from "./paginas/LoginPage.jsx";
import GaleriaPage from "./paginas/GaleriaPage.jsx";
import RegistroPage from "./paginas/RegistroPage.jsx";
import DetallePage from "./paginas/DetallePage.jsx";
import PerfilPage from "./paginas/PerfilPage.jsx";
import PanelAdministradorPage from "./paginas/PanelAdministradorPage.jsx";
import PanelEditorPage from "./paginas/PanelEditorPage.jsx";
import PanelAuditorPage from "./paginas/PanelAuditorPage.jsx";
import { configuracionDelUsuario } from "./roles.js";
import useGuardados from "./hooks/useGuardados.js";

const paginasSinEnlace = ["detalle", "perfil"];

const titulosDePagina = {
    galeria: "Explorar",
    registro: "Registrar imagen",
    detalle: "Detalle",
    perfil: "Perfil",
    panelAdministrador: "Usuarios",
    panelEditor: "Contenido",
    panelAuditor: "Auditoría",
};

function leerRuta() {
    const partes = window.location.hash.replace("#/", "").split("/");
    const id = Number(partes[1]);
    return { pagina: partes[0] || null, imagenId: id || null };
}

function App() {
    const [usuario, setUsuario] = useState(JSON.parse(localStorage.getItem("usuario")));
    const [pagina, setPagina] = useState(() => {
        const ruta = leerRuta();
        if (usuario && ruta.pagina) return ruta.pagina;
        return usuario ? configuracionDelUsuario(usuario).paginaInicial : "galeria";
    });
    const [imagenId, setImagenId] = useState(() => leerRuta().imagenId);
    const { idsGuardados, alternarGuardado, puedeGuardar } = useGuardados(usuario);
    const alGuardar = puedeGuardar ? alternarGuardado : undefined;

    const configuracion = usuario ? configuracionDelUsuario(usuario) : null;
    const paginasPermitidas = configuracion
        ? configuracion.enlaces.map((enlace) => enlace.pagina).concat(paginasSinEnlace)
        : [];
    const detalleSinImagen = pagina === "detalle" && !imagenId;
    const paginaVisible =
        configuracion && paginasPermitidas.includes(pagina) && !detalleSinImagen ? pagina : configuracion?.paginaInicial;

    useEffect(() => {
        const titulo = usuario ? titulosDePagina[pagina] : "Ingresar";
        document.title = "Lumio · " + (titulo || "Galería");
    }, [pagina, usuario]);

    useEffect(() => {
        if (!usuario) {
            if (window.location.hash) {
                window.history.replaceState(null, "", window.location.pathname);
            }
            return;
        }
        const ruta = "#/" + paginaVisible + (paginaVisible === "detalle" ? "/" + imagenId : "");
        if (window.location.hash !== ruta) {
            window.location.hash = ruta;
        }
    }, [usuario, paginaVisible, imagenId]);

    useEffect(() => {
        function alCambiarRuta() {
            const ruta = leerRuta();
            if (ruta.pagina) {
                setPagina(ruta.pagina);
                setImagenId(ruta.imagenId);
            }
        }
        window.addEventListener("hashchange", alCambiarRuta);
        return () => window.removeEventListener("hashchange", alCambiarRuta);
    }, []);

    function ingresar(datos) {
        localStorage.setItem("usuario", JSON.stringify(datos));
        setUsuario(datos);
        setPagina(configuracionDelUsuario(datos).paginaInicial);
    }

    function salir() {
        localStorage.removeItem("usuario");
        setUsuario(null);
    }

    function abrirDetalle(id) {
        setImagenId(id);
        setPagina("detalle");
        window.scrollTo(0, 0);
    }

    if (!usuario) {
        return <LoginPage alIngresar={ingresar} />;
    }

    return (
        <>
            <Header usuario={usuario} pagina={paginaVisible} alIr={setPagina} />
            {paginaVisible === "galeria" && <GaleriaPage alAbrir={abrirDetalle} idsGuardados={idsGuardados} alGuardar={alGuardar} />}
            {paginaVisible === "registro" && (
                <RegistroPage usuario={usuario} alTerminar={() => setPagina("galeria")} />
            )}
            {paginaVisible === "detalle" && (
                <DetallePage
                    imagenId={imagenId}
                    usuario={usuario}
                    alAbrir={abrirDetalle}
                    alEliminar={() => setPagina(configuracion.paginaInicial)}
                    idsGuardados={idsGuardados}
                    alGuardar={alGuardar}
                />
            )}
            {paginaVisible === "perfil" && (
                <PerfilPage
                    usuario={usuario}
                    alSalir={salir}
                    alAbrir={abrirDetalle}
                    idsGuardados={idsGuardados}
                    alGuardar={alGuardar}
                />
            )}
            {paginaVisible === "panelAdministrador" && <PanelAdministradorPage usuario={usuario} />}
            {paginaVisible === "panelEditor" && <PanelEditorPage alVerImagen={abrirDetalle} />}
            {paginaVisible === "panelAuditor" && <PanelAuditorPage />}
            <Footer />
            <Dock usuario={usuario} pagina={paginaVisible} alIr={setPagina} />
        </>
    );
}

export default App;
