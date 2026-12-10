import { useState } from "react";
import FilaUsuario from "../moleculas/FilaUsuario.jsx";
import MensajeEstado from "../atomos/MensajeEstado.jsx";
import useConsulta from "../hooks/useConsulta.js";
import { pedir } from "../api.js";

function TablaUsuarios({ usuarioActual, version }) {
    const [mensaje, setMensaje] = useState("");
    const [mensajeEsError, setMensajeEsError] = useState(true);
    const [recarga, setRecarga] = useState(0);
    const { datos: usuarios, cargando, error } = useConsulta("/api/usuarios/", version + recarga);

    function actualizarUsuario(id, cambios, textoExito) {
        setMensaje("");
        setMensajeEsError(true);
        pedir("/api/usuarios/" + id, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cambios),
        })
            .then((respuesta) => {
                if (respuesta.ok) {
                    setRecarga(recarga + 1);
                    if (textoExito) {
                        setMensajeEsError(false);
                        setMensaje(textoExito);
                    }
                } else {
                    respuesta.json().then((error) => setMensaje(typeof error.detail === "string" ? error.detail : "No se pudo actualizar"));
                }
            })
            .catch(() => setMensaje("No se pudo conectar con la API"));
    }

    function eliminarUsuario(id) {
        setMensaje("");
        pedir("/api/usuarios/" + id, { method: "DELETE" })
            .then((respuesta) => {
                if (respuesta.ok) {
                    setRecarga(recarga + 1);
                } else {
                    respuesta.json().then((error) => setMensaje(typeof error.detail === "string" ? error.detail : "No se pudo eliminar"));
                }
            })
            .catch(() => setMensaje("No se pudo conectar con la API"));
    }

    return (
        <section>
            <h2 className="mt-8 mb-3 text-xl font-bold">Usuarios registrados ({usuarios.length})</h2>
            <div className="overflow-x-auto bg-white border border-linea rounded-2xl">
                <table className="w-full text-left">
                    <thead className="bg-papel">
                        <tr>
                            <th className="p-3">Nombre</th>
                            <th className="p-3">Correo</th>
                            <th className="p-3">Rol</th>
                            <th className="p-3">Estado</th>
                            <th className="p-3">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map((usuario) => (
                            <FilaUsuario
                                key={usuario.id}
                                usuario={usuario}
                                esUsuarioActual={usuario.id === usuarioActual.id}
                                alCambiarRol={(id, rol) => actualizarUsuario(id, { rol: rol })}
                                alCambiarEstado={(id, estado) => actualizarUsuario(id, { estado: estado })}
                                alCambiarContrasena={(id, contrasena) =>
                                    actualizarUsuario(id, { contrasena: contrasena }, "Contraseña actualizada")
                                }
                                alEliminar={eliminarUsuario}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
            {cargando && <MensajeEstado texto="Cargando usuarios..." />}
            {error && <MensajeEstado texto={error} error />}
            {mensaje && <MensajeEstado texto={mensaje} error={mensajeEsError} />}
        </section>
    );
}

export default TablaUsuarios;
