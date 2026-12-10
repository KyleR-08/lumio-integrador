import Etiqueta from "../atomos/Etiqueta.jsx";

function CampoFormulario({ id, etiqueta, error, children }) {
    return (
        <div>
            <Etiqueta id={id} texto={etiqueta} />
            {children}
            {error && <p className="mt-1 text-sm font-bold text-red-700">{error}</p>}
        </div>
    );
}

export default CampoFormulario;
