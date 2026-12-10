import FotoImagen from "../atomos/FotoImagen.jsx";
import MetaTexto from "../atomos/MetaTexto.jsx";
import Boton from "../atomos/Boton.jsx";
import BotonGuardar from "../atomos/BotonGuardar.jsx";
import AutorImagen from "../moleculas/AutorImagen.jsx";
import { iniciales } from "../api.js";

function DetalleImagen({ imagen, puedeEliminar, alEliminar, guardada, alGuardar }) {
    const fecha = new Date(imagen.fecha_registro).toLocaleDateString("es-EC", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <article className="grid gap-6 md:grid-cols-2 items-start">
            <FotoImagen url={imagen.url} titulo={imagen.titulo} />
            <div>
                <MetaTexto texto={imagen.categoria_nombre + " · Imagen #" + imagen.id} />
                <h1 className="mt-1 mb-2 text-3xl font-extrabold">{imagen.titulo}</h1>
                <p>{imagen.descripcion}</p>
                <AutorImagen
                    iniciales={iniciales(imagen.usuario_nombre)}
                    nombre={imagen.usuario_nombre}
                    fecha={fecha}
                />
                <div className="flex flex-wrap gap-3">
                    {alGuardar && (
                        <BotonGuardar guardada={guardada} alClick={() => alGuardar(imagen.id)} conTexto />
                    )}
                    <a
                        href={imagen.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block mt-6 px-6 py-3 font-bold text-center rounded-lg bg-dorado text-vino hover:bg-dorado-claro"
                    >
                        Descargar
                    </a>
                    {puedeEliminar && (
                        <Boton texto="Eliminar" variante="contorno" alClick={alEliminar} />
                    )}
                </div>
            </div>
        </article>
    );
}

export default DetalleImagen;
