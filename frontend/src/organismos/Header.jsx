import Logo from "../atomos/Logo.jsx";
import Avatar from "../atomos/Avatar.jsx";
import EnlaceNav from "../moleculas/EnlaceNav.jsx";
import { iniciales } from "../api.js";
import { configuracionDelUsuario } from "../roles.js";

function Header({ usuario, pagina, alIr }) {
    const enlaces = configuracionDelUsuario(usuario).enlaces.filter((enlace) => enlace.pagina !== "perfil");

    return (
        <header className="sticky top-0 z-10 flex items-center justify-between px-4 md:px-8 py-4 bg-white border-b border-linea">
            <Logo className="h-16" />
            <nav className="hidden md:block">
                <ul className="flex gap-6">
                    {enlaces.map((enlace) => (
                        <li key={enlace.pagina}>
                            <EnlaceNav
                                texto={enlace.texto}
                                activo={pagina === enlace.pagina}
                                alClick={() => alIr(enlace.pagina)}
                            />
                        </li>
                    ))}
                </ul>
            </nav>
            <button
                type="button"
                onClick={() => alIr("perfil")}
                aria-label="Perfil"
                title="Perfil"
                className="hidden md:block cursor-pointer"
            >
                <Avatar iniciales={iniciales(usuario.nombre)} />
            </button>
        </header>
    );
}

export default Header;
