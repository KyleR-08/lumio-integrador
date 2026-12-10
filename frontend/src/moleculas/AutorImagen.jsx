import Avatar from "../atomos/Avatar.jsx";
import MetaTexto from "../atomos/MetaTexto.jsx";

function AutorImagen({ iniciales, nombre, fecha }) {
    return (
        <div className="flex items-center gap-3 mt-6">
            <Avatar iniciales={iniciales} />
            <div>
                <strong>{nombre}</strong>
                <MetaTexto texto={"Responsable · " + fecha} />
            </div>
        </div>
    );
}

export default AutorImagen;
