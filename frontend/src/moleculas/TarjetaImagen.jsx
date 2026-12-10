import FotoImagen from "../atomos/FotoImagen.jsx";
import MetaTexto from "../atomos/MetaTexto.jsx";
import BotonGuardar from "../atomos/BotonGuardar.jsx";

function TarjetaImagen({ imagen, alAbrir, guardada, alGuardar }) {
    return (
        <li className="relative">
            <button
                type="button"
                onClick={() => alAbrir(imagen.id)}
                className="group block w-full text-left cursor-pointer"
            >
                <div className="rounded-2xl group-hover:shadow-lg">
                    <FotoImagen url={imagen.url} titulo={imagen.titulo} />
                </div>
                <h3 className="mt-3 mb-1 font-bold">{imagen.titulo}</h3>
                <MetaTexto texto={imagen.categoria_nombre + " · " + imagen.usuario_nombre} />
            </button>
            {alGuardar && (
                <div className="absolute top-3 right-3">
                    <BotonGuardar guardada={guardada} alClick={() => alGuardar(imagen.id)} />
                </div>
            )}
        </li>
    );
}

export default TarjetaImagen;
