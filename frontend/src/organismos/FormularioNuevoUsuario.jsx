import { useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario.jsx";
import Entrada from "../atomos/Entrada.jsx";
import EntradaContrasena from "../moleculas/EntradaContrasena.jsx";
import Seleccion from "../atomos/Seleccion.jsx";
import Boton from "../atomos/Boton.jsx";
import MensajeEstado from "../atomos/MensajeEstado.jsx";
import { pedir } from "../api.js";
import { ROLES_DISPONIBLES } from "../roles.js";

const opcionesDeRol = ROLES_DISPONIBLES.map((rol) => ({ id: rol, nombre: rol }));

function FormularioNuevoUsuario({ alCrear }) {
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [rol, setRol] = useState("");
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState("");
    const [enviando, setEnviando] = useState(false);

    function validar() {
        const nuevos = {};
        if (nombre.trim().length < 3) {
            nuevos.nombre = "El nombre debe tener al menos 3 caracteres";
        }
        if (!/^\S+@\S+\.\S+$/.test(correo.trim())) {
            nuevos.correo = "Escribe un correo válido";
        }
        if (contrasena.length < 8) {
            nuevos.contrasena = "La contraseña debe tener al menos 8 caracteres";
        }
        if (!rol) {
            nuevos.rol = "Selecciona un rol";
        }
        return nuevos;
    }

    function enviar(e) {
        e.preventDefault();
        const nuevos = validar();
        setErrores(nuevos);
        setMensaje("");
        if (Object.keys(nuevos).length > 0) {
            return;
        }
        setEnviando(true);
        pedir("/api/usuarios/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre: nombre.trim(), correo: correo.trim(), contrasena: contrasena, rol: rol }),
        })
            .then((respuesta) => {
                setEnviando(false);
                if (respuesta.ok) {
                    setNombre("");
                    setCorreo("");
                    setContrasena("");
                    setRol("");
                    setMensaje("Usuario creado");
                    alCrear();
                } else {
                    respuesta.json().then((error) => {
                        setMensaje(typeof error.detail === "string" ? error.detail : "Revisa los datos del formulario");
                    });
                }
            })
            .catch(() => {
                setEnviando(false);
                setMensaje("No se pudo conectar con la API");
            });
    }

    return (
        <form onSubmit={enviar} className="p-6 bg-white border border-linea rounded-2xl">
            <h2 className="mt-0 mb-2 text-xl font-bold">Crear usuario con rol</h2>
            <div className="grid gap-x-4 md:grid-cols-2">
                <CampoFormulario id="nombre-usuario" etiqueta="Nombre" error={errores.nombre}>
                    <Entrada id="nombre-usuario" tipo="text" valor={nombre} alCambiar={(e) => setNombre(e.target.value)} />
                </CampoFormulario>
                <CampoFormulario id="correo-usuario" etiqueta="Correo" error={errores.correo}>
                    <Entrada id="correo-usuario" tipo="email" valor={correo} alCambiar={(e) => setCorreo(e.target.value)} />
                </CampoFormulario>
                <CampoFormulario id="contrasena-usuario" etiqueta="Contraseña inicial" error={errores.contrasena}>
                    <EntradaContrasena
                        id="contrasena-usuario"
                        
                        valor={contrasena}
                        alCambiar={(e) => setContrasena(e.target.value)}
                    />
                </CampoFormulario>
                <CampoFormulario id="rol-usuario" etiqueta="Rol" error={errores.rol}>
                    <Seleccion
                        id="rol-usuario"
                        valor={rol}
                        alCambiar={(e) => setRol(e.target.value)}
                        opciones={opcionesDeRol}
                        textoInicial="Seleccionar rol"
                    />
                </CampoFormulario>
            </div>
            <Boton texto={enviando ? "Creando..." : "Crear usuario"} variante="dorado" tipo="submit" deshabilitado={enviando} />
            {mensaje && <MensajeEstado texto={mensaje} error={mensaje !== "Usuario creado"} />}
        </form>
    );
}

export default FormularioNuevoUsuario;
