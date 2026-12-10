import Avatar from "../atomos/Avatar.jsx";
import Boton from "../atomos/Boton.jsx";
import { iniciales } from "../api.js";

function PerfilPage({ usuario, alSalir }) {
    return (
        <main className="max-w-xl mx-auto px-4 pt-6 pb-24">
            <h1 className="mb-6 text-3xl font-extrabold">Mi perfil</h1>
            <section className="flex flex-col items-center gap-3 p-6 bg-white border border-linea rounded-2xl text-center">
                <Avatar iniciales={iniciales(usuario.nombre)} grande />
                <h2 className="text-2xl font-extrabold">{usuario.nombre}</h2>
                <p className="text-gris">{usuario.correo}</p>
                <span className="px-3 py-1 text-sm font-bold bg-dorado-claro rounded-full">{usuario.rol}</span>
                <Boton texto="Cerrar sesión" variante="oscuro" alClick={alSalir} />
            </section>
        </main>
    );
}

export default PerfilPage;
