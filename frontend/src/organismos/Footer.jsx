import { useState, useEffect } from "react";

function Footer() {
    const [fecha, setFecha] = useState(new Date());

    useEffect(() => {
        setFecha(new Date());
    }, []);

    return (
        <footer className="px-4 py-6 mb-16 md:mb-0 text-center text-sm text-gris bg-white border-t border-linea">
            <p className="m-0 font-bold text-vino">Lumio · Galería Cloud Segura</p>
            <p className="m-0">Universidad Internacional del Ecuador · {fecha.getFullYear()}</p>
        </footer>
    );
}

export default Footer;
