import { useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario.jsx";
import Entrada from "../atomos/Entrada.jsx";
import EntradaContrasena from "../moleculas/EntradaContrasena.jsx";
import Boton from "../atomos/Boton.jsx";
import MensajeEstado from "../atomos/MensajeEstado.jsx";
import { pedir } from "../api.js";

function FormularioLogin({ alIngresar, alCrearCuenta }) {
    const [correo, setCorreo] = useState("");
    const [clave, setClave] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [enviando, setEnviando] = useState(false);

    function enviar(e) {
        e.preventDefault();
        setEnviando(true);
        setMensaje("");
        pedir("/api/usuarios/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ correo: correo, contrasena: clave }),
        })
            .then((respuesta) => respuesta.json())
            .then((resultado) => {
                setEnviando(false);
                if (resultado.detail) {
                    setMensaje(typeof resultado.detail === "string" ? resultado.detail : "Revisa tus datos");
                } else {
                    alIngresar(resultado);
                }
            })
            .catch(() => {
                setEnviando(false);
                setMensaje("No se pudo conectar con la API");
            });
    }

    return (
        <form
            onSubmit={enviar}
            className="w-full max-w-md mx-auto p-6 bg-white border border-linea rounded-2xl"
        >
            <h2 className="mt-0 mb-4 text-xl font-bold">Bienvenido</h2>
            <CampoFormulario id="correo" etiqueta="Correo">
                <Entrada
                    id="correo"
                    tipo="email"
                    valor={correo}
                    alCambiar={(e) => setCorreo(e.target.value)}
                    placeholder="nombre@lumio.app"
                />
            </CampoFormulario>
            <CampoFormulario id="clave" etiqueta="Contraseña">
                <EntradaContrasena
                    id="clave"
                    
                    valor={clave}
                    alCambiar={(e) => setClave(e.target.value)}
                    placeholder="••••••••"
                />
            </CampoFormulario>
            <Boton texto="Ingresar a Lumio" variante="oscuro" tipo="submit" deshabilitado={enviando} />
            {mensaje && <MensajeEstado texto={mensaje} error />}
            <button
                type="button"
                onClick={alCrearCuenta}
                className="block mx-auto mt-4 font-bold text-vino underline cursor-pointer"
            >
                Crear cuenta de cliente
            </button>
        </form>
    );
}

export default FormularioLogin;
