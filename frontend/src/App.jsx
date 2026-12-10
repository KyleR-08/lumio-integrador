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

function App() {
    const [usuario, setUsuario] = useState(JSON.parse(localStorage.getItem("usuario")));
    const [pagina, setPagina] = useState(usuario ? configuracionDelUsuario(usuario).paginaInicial : "galeria");
    const [imagenId, setImagenId] = useState(null);
    const { idsGuardados, alternarGuardado, puedeGuardar } = useGuardados(usuario);
    const alGuardar = puedeGuardar ? alternarGuardado : undefined;

    useEffect(() => {
        const titulo = usuario ? titulosDePagina[pagina] : "Ingresar";
        document.title = "Lumio · " + (titulo || "Galería");
    }, [pagina, usuario]);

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

    const configuracion = configuracionDelUsuario(usuario);
    const paginasPermitidas = configuracion.enlaces.map((enlace) => enlace.pagina).concat(paginasSinEnlace);
    const paginaVisible = paginasPermitidas.includes(pagina) ? pagina : configuracion.paginaInicial;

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
