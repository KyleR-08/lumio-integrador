import { useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario.jsx";
import Entrada from "../atomos/Entrada.jsx";
import EntradaContrasena from "../moleculas/EntradaContrasena.jsx";
import Boton from "../atomos/Boton.jsx";
import MensajeEstado from "../atomos/MensajeEstado.jsx";
import { pedir } from "../api.js";

const LONGITUD_MINIMA_CONTRASENA = 8;

function FormularioCuenta({ alIngresar, alVolverAIngresar }) {
    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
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
        if (contrasena.length < LONGITUD_MINIMA_CONTRASENA) {
            nuevos.contrasena = "La contraseña debe tener al menos " + LONGITUD_MINIMA_CONTRASENA + " caracteres";
        }
        return nuevos;
    }

    function ingresarConLaCuentaNueva() {
        pedir("/api/usuarios/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ correo: correo.trim(), contrasena: contrasena }),
        })
            .then((respuesta) => respuesta.json())
            .then((sesion) => {
                setEnviando(false);
                if (sesion.token) {
                    alIngresar(sesion);
                } else {
                    alVolverAIngresar();
                }
            })
            .catch(() => {
                setEnviando(false);
                setMensaje("La cuenta se creó, pero no se pudo iniciar sesión");
            });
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
        pedir("/api/usuarios/registro", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre: nombre.trim(), correo: correo.trim(), contrasena: contrasena }),
        })
            .then((respuesta) => {
                if (respuesta.ok) {
                    ingresarConLaCuentaNueva();
                } else {
                    setEnviando(false);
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
        <form onSubmit={enviar} className="w-full max-w-md mx-auto p-6 bg-white border border-linea rounded-2xl">
            <h2 className="mt-0 mb-4 text-xl font-bold">Crear cuenta de cliente</h2>
            <CampoFormulario id="nombre-cuenta" etiqueta="Nombre" error={errores.nombre}>
                <Entrada
                    id="nombre-cuenta"
                    tipo="text"
                    valor={nombre}
                    alCambiar={(e) => setNombre(e.target.value)}
                    placeholder="Tu nombre y apellido"
                />
            </CampoFormulario>
            <CampoFormulario id="correo-cuenta" etiqueta="Correo" error={errores.correo}>
                <Entrada
                    id="correo-cuenta"
                    tipo="email"
                    valor={correo}
                    alCambiar={(e) => setCorreo(e.target.value)}
                    placeholder="nombre@correo.com"
                />
            </CampoFormulario>
            <CampoFormulario id="contrasena-cuenta" etiqueta="Contraseña" error={errores.contrasena}>
                <EntradaContrasena
                    id="contrasena-cuenta"
                    
                    valor={contrasena}
                    alCambiar={(e) => setContrasena(e.target.value)}
                    placeholder="Mínimo 8 caracteres"
                />
            </CampoFormulario>
            <Boton texto={enviando ? "Creando cuenta..." : "Crear cuenta"} variante="oscuro" tipo="submit" deshabilitado={enviando} />
            {mensaje && <MensajeEstado texto={mensaje} error />}
            <button
                type="button"
                onClick={alVolverAIngresar}
                className="block mx-auto mt-4 font-bold text-vino underline cursor-pointer"
            >
                Ya tengo cuenta
            </button>
        </form>
    );
}

export default FormularioCuenta;
