import { useState } from "react";
import FilaImagenEditor from "../moleculas/FilaImagenEditor.jsx";
import MensajeEstado from "../atomos/MensajeEstado.jsx";
import useConsulta from "../hooks/useConsulta.js";
import { pedir } from "../api.js";

function TablaImagenesEditor({ alVer }) {
    const [mensaje, setMensaje] = useState("");
    const [recarga, setRecarga] = useState(0);
    const { datos: imagenes, cargando, error } = useConsulta("/api/imagenes/", recarga);

    function eliminar(id) {
        setMensaje("");
        pedir("/api/imagenes/" + id, { method: "DELETE" })
            .then((respuesta) => {
                if (respuesta.ok) {
                    setRecarga(recarga + 1);
                } else {
                    setMensaje("No se pudo eliminar la imagen");
                }
            })
            .catch(() => setMensaje("No se pudo conectar con la API"));
    }

    return (
        <section>
            <h2 className="mt-8 mb-3 text-xl font-bold">Imágenes publicadas ({imagenes.length})</h2>
            <div className="overflow-x-auto bg-white border border-linea rounded-2xl">
                <table className="w-full text-left">
                    <thead className="bg-papel">
                        <tr>
                            <th className="p-3">Imagen</th>
                            <th className="p-3">Título</th>
                            <th className="p-3">Categoría</th>
                            <th className="p-3">Responsable</th>
                            <th className="p-3">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {imagenes.map((imagen) => (
                            <FilaImagenEditor key={imagen.id} imagen={imagen} alVer={alVer} alEliminar={eliminar} />
                        ))}
                    </tbody>
                </table>
            </div>
            {cargando && <MensajeEstado texto="Cargando imágenes..." />}
            {error && <MensajeEstado texto={error} error />}
            {!cargando && !error && imagenes.length === 0 && !mensaje && <MensajeEstado texto="No hay imágenes publicadas" />}
            {mensaje && <MensajeEstado texto={mensaje} error />}
        </section>
    );
}

export default TablaImagenesEditor;
