import FormularioRegistro from "../organismos/FormularioRegistro.jsx";

function RegistroPage({ usuario, alTerminar }) {
    return (
        <main className="max-w-xl mx-auto px-4 pt-6 pb-24">
            <h1 className="mb-2 text-3xl font-extrabold">Registrar imagen</h1>
            <p className="text-gris">Añade una nueva publicación a la galería.</p>
            <FormularioRegistro usuario={usuario} alTerminar={alTerminar} />
        </main>
    );
}

export default RegistroPage;
