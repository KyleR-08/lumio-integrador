import { FaHouse, FaRegSquarePlus, FaRegUser, FaUsersGear, FaTags, FaClipboardList } from "react-icons/fa6";

export const ROLES_DISPONIBLES = ["Usuario", "Editor", "Administrador", "Auditor"];

const enlaceExplorar = { pagina: "galeria", texto: "Explorar", icono: FaHouse };
const enlaceRegistrarImagen = { pagina: "registro", texto: "Registrar", icono: FaRegSquarePlus };
const enlacePerfil = { pagina: "perfil", texto: "Perfil", icono: FaRegUser };

export const configuracionPorRol = {
    Usuario: {
        paginaInicial: "galeria",
        enlaces: [enlaceExplorar, enlaceRegistrarImagen, enlacePerfil],
    },
    Editor: {
        paginaInicial: "panelEditor",
        enlaces: [
            { pagina: "panelEditor", texto: "Contenido", icono: FaTags },
            enlaceExplorar,
            enlaceRegistrarImagen,
            enlacePerfil,
        ],
    },
    Administrador: {
        paginaInicial: "panelAdministrador",
        enlaces: [
            { pagina: "panelAdministrador", texto: "Usuarios", icono: FaUsersGear },
            { pagina: "panelEditor", texto: "Contenido", icono: FaTags },
            enlaceExplorar,
            enlaceRegistrarImagen,
            enlacePerfil,
        ],
    },
    Auditor: {
        paginaInicial: "panelAuditor",
        enlaces: [
            { pagina: "panelAuditor", texto: "Auditoría", icono: FaClipboardList },
            enlaceExplorar,
            enlacePerfil,
        ],
    },
};

export function configuracionDelUsuario(usuario) {
    return configuracionPorRol[usuario.rol] || configuracionPorRol.Usuario;
}

export function puedeEliminarCualquierImagen(usuario) {
    return usuario.rol === "Administrador" || usuario.rol === "Editor";
}

export function puedeGuardarImagenes(usuario) {
    return usuario.rol !== "Auditor";
}
