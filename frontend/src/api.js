export const API = "http://32.195.254.91:8000";

export function pedir(ruta, opciones = {}) {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    if (usuario && usuario.token) {
        opciones.headers = { ...opciones.headers, Authorization: "Bearer " + usuario.token };
    }
    return fetch(API + ruta, opciones).then((respuesta) => {
        if (respuesta.status === 401 && ruta !== "/api/usuarios/login") {
            localStorage.removeItem("usuario");
            window.location.reload();
        }
        return respuesta;
    });
}

export function iniciales(nombre) {
    const partes = nombre.split(" ");
    let letras = partes[0][0];
    if (partes[1]) {
        letras = letras + partes[1][0];
    }
    return letras.toUpperCase();
}
