import { useState, useEffect } from "react";
import DetalleImagen from "../organismos/DetalleImagen.jsx";
import ImagenesRelacionadas from "../organismos/ImagenesRelacionadas.jsx";
import MensajeEstado from "../atomos/MensajeEstado.jsx";
import { pedir } from "../api.js";
import { puedeEliminarCualquierImagen } from "../roles.js";

function DetallePage({ imagenId, usuario, alAbrir, alEliminar, idsGuardados, alGuardar }) {
    const [imagen, setImagen] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let vigente = true;
        setImagen(null);
        setError("");
        window.scrollTo(0, 0);
        pedir("/api/imagenes/" + imagenId)
            .then((respuesta) => respuesta.json())
            .then((datos) => {
                if (!vigente) return;
                if (datos.detail) {
                    setError("Imagen no encontrada");
                } else {
                    setImagen(datos);
                }
            })
            .catch(() => {
                if (vigente) setError("No se pudo conectar con la API");
            });
        return () => {
            vigente = false;
        };
    }, [imagenId]);

    useEffect(() => {
        if (imagen) {
            document.title = "Lumio · " + imagen.titulo;
        }
    }, [imagen]);

    function eliminar() {
        pedir("/api/imagenes/" + imagenId, { method: "DELETE" })
            .then((respuesta) => {
                if (respuesta.ok) {
                    alEliminar();
                } else {
                    setError("No tienes permiso para eliminar esta imagen");
                }
            })
            .catch(() => setError("No se pudo conectar con la API"));
    }

    return (
        <main className="max-w-6xl mx-auto px-4 pt-6 pb-24">
            {error && <MensajeEstado texto={error} error />}
            {!imagen && !error && <MensajeEstado texto="Cargando imagen..." />}
            {imagen && (
                <>
                    <DetalleImagen
                        imagen={imagen}
                        puedeEliminar={puedeEliminarCualquierImagen(usuario) || usuario.id === imagen.usuario_id}
                        alEliminar={eliminar}
                        guardada={idsGuardados ? idsGuardados.includes(imagen.id) : false}
                        alGuardar={alGuardar}
                    />
                    <ImagenesRelacionadas
                        imagen={imagen}
                        alAbrir={alAbrir}
                        idsGuardados={idsGuardados}
                        alGuardar={alGuardar}
                    />
                </>
            )}
        </main>
    );
}

export default DetallePage;
