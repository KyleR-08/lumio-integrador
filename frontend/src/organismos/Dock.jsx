import DockEnlace from "../moleculas/DockEnlace.jsx";
import { configuracionDelUsuario } from "../roles.js";

function Dock({ usuario, pagina, alIr }) {
    const enlaces = configuracionDelUsuario(usuario).enlaces;

    return (
        <nav className="md:hidden fixed inset-x-0 bottom-0 z-10 bg-white border-t border-linea">
            <ul className="flex justify-around p-2">
                {enlaces.map((enlace) => (
                    <li key={enlace.pagina}>
                        <DockEnlace
                            icono={enlace.icono}
                            etiqueta={enlace.texto}
                            activo={pagina === enlace.pagina}
                            alClick={() => alIr(enlace.pagina)}
                        />
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Dock;
