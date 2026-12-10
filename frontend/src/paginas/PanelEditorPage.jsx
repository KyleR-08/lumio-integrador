import GestionCategorias from "../organismos/GestionCategorias.jsx";
import TablaImagenesEditor from "../organismos/TablaImagenesEditor.jsx";

function PanelEditorPage({ alVerImagen }) {
    return (
        <main className="max-w-6xl mx-auto px-4 pt-6 pb-24">
            <h1 className="mb-2 text-3xl font-extrabold">Gestión de contenido</h1>
            <p className="mb-6 text-gris">Administra las categorías y retira imágenes de la galería.</p>
            <GestionCategorias />
            <TablaImagenesEditor alVer={alVerImagen} />
        </main>
    );
}

export default PanelEditorPage;
