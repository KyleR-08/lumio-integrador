import TarjetaImagen from "../moleculas/TarjetaImagen.jsx";
import TarjetaCargando from "../moleculas/TarjetaCargando.jsx";
import MensajeEstado from "../atomos/MensajeEstado.jsx";

const cantidadEsqueletos = 8;

function Galeria({ imagenes, cargando, error, alAbrir, idsGuardados, alGuardar, textoVacio }) {
    if (cargando) {
        return (
            <ul role="status" aria-label="Cargando imágenes" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {Array.from({ length: cantidadEsqueletos }, (_, indice) => (
                    <TarjetaCargando key={indice} />
                ))}
            </ul>
        );
    }
    if (error) {
        return <MensajeEstado texto={error} error />;
    }
    if (imagenes.length === 0) {
        return <MensajeEstado texto={textoVacio || "No hay imágenes para mostrar"} />;
    }
    return (
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {imagenes.map((imagen) => (
                <TarjetaImagen
                    key={imagen.id}
                    imagen={imagen}
                    alAbrir={alAbrir}
                    guardada={idsGuardados ? idsGuardados.includes(imagen.id) : false}
                    alGuardar={alGuardar}
                />
            ))}
        </ul>
    );
}

export default Galeria;
