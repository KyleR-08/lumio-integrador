import { useState } from "react";
import Insignia from "../atomos/Insignia.jsx";
import EntradaContrasena from "./EntradaContrasena.jsx";
import BotonTabla from "../atomos/BotonTabla.jsx";
import { ROLES_DISPONIBLES } from "../roles.js";

function FilaUsuario({ usuario, esUsuarioActual, alCambiarRol, alCambiarEstado, alCambiarContrasena, alEliminar }) {
    const estaActivo = usuario.estado === "Activo";
    const [cambiandoContrasena, setCambiandoContrasena] = useState(false);
    const [contrasenaNueva, setContrasenaNueva] = useState("");

    function guardarContrasena() {
        if (contrasenaNueva.length < 8) {
            return;
        }
        alCambiarContrasena(usuario.id, contrasenaNueva);
        setContrasenaNueva("");
        setCambiandoContrasena(false);
    }

    function cancelarContrasena() {
        setContrasenaNueva("");
        setCambiandoContrasena(false);
    }

    return (
        <tr className="border-t border-linea">
            <td className="p-3 font-bold">{usuario.nombre}</td>
            <td className="p-3">{usuario.correo}</td>
            <td className="p-3">
                <select
                    value={usuario.rol}
                    disabled={esUsuarioActual}
                    onChange={(e) => alCambiarRol(usuario.id, e.target.value)}
                    aria-label={"Rol de " + usuario.nombre}
                    className="px-3 py-1 bg-white border border-linea rounded-lg disabled:opacity-60"
                >
                    {ROLES_DISPONIBLES.map((rol) => (
                        <option key={rol} value={rol}>
                            {rol}
                        </option>
                    ))}
                </select>
            </td>
            <td className="p-3">
                <Insignia texto={usuario.estado} tono={estaActivo ? "verde" : "rojo"} />
            </td>
            <td className="p-3">
                {cambiandoContrasena ? (
                    <div className="flex flex-wrap gap-2">
                        <div className="w-56">
                            <label htmlFor={"contrasena-fila-" + usuario.id} className="sr-only">
                                {"Nueva contraseña de " + usuario.nombre}
                            </label>
                            <EntradaContrasena
                                id={"contrasena-fila-" + usuario.id}
                                valor={contrasenaNueva}
                                alCambiar={(e) => setContrasenaNueva(e.target.value)}
                                placeholder="Mínimo 8 caracteres"
                            />
                        </div>
                        <BotonTabla texto="Guardar" deshabilitado={contrasenaNueva.length < 8} alClick={guardarContrasena} />
                        <BotonTabla texto="Cancelar" alClick={cancelarContrasena} />
                    </div>
                ) : (
                <div className="flex flex-wrap gap-2">
                    <BotonTabla texto="Contraseña" alClick={() => setCambiandoContrasena(true)} />
                    <BotonTabla
                        texto={estaActivo ? "Desactivar" : "Activar"}
                        deshabilitado={esUsuarioActual}
                        alClick={() => alCambiarEstado(usuario.id, estaActivo ? "Inactivo" : "Activo")}
                    />
                    <BotonTabla
                        texto="Eliminar"
                        peligro
                        deshabilitado={esUsuarioActual}
                        alClick={() => alEliminar(usuario.id)}
                    />
                </div>
                )}
            </td>
        </tr>
    );
}

export default FilaUsuario;
