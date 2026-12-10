import TarjetaImagen from "../moleculas/TarjetaImagen.jsx";
import MensajeEstado from "../atomos/MensajeEstado.jsx";

function Galeria({ imagenes, cargando, error, alAbrir, idsGuardados, alGuardar, textoVacio }) {
    if (cargando) {
        return <MensajeEstado texto="Cargando imágenes..." />;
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
