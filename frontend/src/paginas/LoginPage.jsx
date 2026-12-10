import { useState } from "react";
import Logo from "../atomos/Logo.jsx";
import FormularioLogin from "../organismos/FormularioLogin.jsx";
import FormularioCuenta from "../organismos/FormularioCuenta.jsx";

function LoginPage({ alIngresar }) {
    const [creandoCuenta, setCreandoCuenta] = useState(false);

    return (
        <main className="grid min-h-screen lg:grid-cols-2">
            <section className="px-6 py-8 lg:p-16 lg:flex lg:flex-col lg:justify-center text-white bg-vino">
                <Logo blanco className="h-36 mb-6" />
                <h1 className="mb-2 text-3xl lg:text-5xl font-extrabold">
                    Imágenes que encuentran <span className="text-dorado">su lugar.</span>
                </h1>
                <p>Galería cloud segura para descubrir, publicar y organizar ideas.</p>
            </section>
            <section className="flex items-center p-6">
                {creandoCuenta ? (
                    <FormularioCuenta alIngresar={alIngresar} alVolverAIngresar={() => setCreandoCuenta(false)} />
                ) : (
                    <FormularioLogin alIngresar={alIngresar} alCrearCuenta={() => setCreandoCuenta(true)} />
                )}
            </section>
        </main>
    );
}

export default LoginPage;
