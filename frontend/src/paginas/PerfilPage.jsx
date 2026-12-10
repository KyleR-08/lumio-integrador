import { useState } from "react";
import Avatar from "../atomos/Avatar.jsx";
import Boton from "../atomos/Boton.jsx";
import Chip from "../atomos/Chip.jsx";
import Galeria from "../organismos/Galeria.jsx";
import useConsulta from "../hooks/useConsulta.js";
import { iniciales } from "../api.js";
import { puedeGuardarImagenes } from "../roles.js";

function PerfilPage({ usuario, alSalir, alAbrir, idsGuardados, alGuardar }) {
    const [pestana, setPestana] = useState("publicaciones");
    const puedeGuardar = puedeGuardarImagenes(usuario);
    const publicaciones = useConsulta("/api/imagenes/?usuario_id=" + usuario.id);
    const guardadas = useConsulta(puedeGuardar ? "/api/guardados/" : "/api/imagenes/?usuario_id=" + usuario.id, idsGuardados.length);
    const pestanaVisible = puedeGuardar ? pestana : "publicaciones";

    return (
        <main className="max-w-6xl mx-auto px-4 pt-6 pb-24">
            <h1 className="mb-6 text-3xl font-extrabold">Mi perfil</h1>
            <section className="flex flex-col items-center gap-3 p-6 bg-white border border-linea rounded-2xl text-center">
                <Avatar iniciales={iniciales(usuario.nombre)} grande />
                <h2 className="text-2xl font-extrabold">{usuario.nombre}</h2>
                <p className="text-gris">{usuario.correo}</p>
                <span className="px-3 py-1 text-sm font-bold bg-dorado-claro rounded-full">{usuario.rol}</span>
                <div className="w-full max-w-xs">
                    <Boton texto="Cerrar sesión" variante="oscuro" alClick={alSalir} />
                </div>
            </section>
            <div className="flex flex-wrap justify-center gap-3 mt-8 mb-6">
                <Chip
                    texto={"Mis publicaciones (" + publicaciones.datos.length + ")"}
                    activo={pestanaVisible === "publicaciones"}
                    alClick={() => setPestana("publicaciones")}
                />
                {puedeGuardar && (
                    <Chip
                        texto={"Guardados (" + guardadas.datos.length + ")"}
                        activo={pestanaVisible === "guardados"}
                        alClick={() => setPestana("guardados")}
                    />
                )}
            </div>
            {pestanaVisible === "publicaciones" && (
                <Galeria
                    imagenes={publicaciones.datos}
                    cargando={publicaciones.cargando}
                    error={publicaciones.error}
                    alAbrir={alAbrir}
                    idsGuardados={puedeGuardar ? idsGuardados : undefined}
                    alGuardar={puedeGuardar ? alGuardar : undefined}
                    textoVacio="Todavía no has publicado imágenes."
                />
            )}
            {pestanaVisible === "guardados" && (
                <Galeria
                    imagenes={guardadas.datos}
                    cargando={guardadas.cargando}
                    error={guardadas.error}
                    alAbrir={alAbrir}
                    idsGuardados={idsGuardados}
                    alGuardar={alGuardar}
                    textoVacio="Aún no has guardado imágenes. Pulsa el marcador en cualquier imagen para guardarla."
                />
            )}
        </main>
    );
}

export default PerfilPage;
