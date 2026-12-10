import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import Entrada from "../atomos/Entrada.jsx";

function EntradaContrasena({ id, valor, alCambiar, placeholder }) {
    const [visible, setVisible] = useState(false);
    const IconoOjo = visible ? FaEyeSlash : FaEye;

    return (
        <div className="relative">
            <Entrada
                id={id}
                tipo={visible ? "text" : "password"}
                valor={valor}
                alCambiar={alCambiar}
                placeholder={placeholder}
            />
            <button
                type="button"
                onClick={() => setVisible(!visible)}
                aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"}
                aria-pressed={visible}
                className="absolute inset-y-0 right-0 px-4 text-gris cursor-pointer hover:text-vino focus:outline-3 focus:outline-dorado rounded-lg"
            >
                <IconoOjo />
            </button>
        </div>
    );
}

export default EntradaContrasena;
