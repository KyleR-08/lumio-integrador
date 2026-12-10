import { useState } from "react";
import FilaCategoria from "../moleculas/FilaCategoria.jsx";
import CampoFormulario from "../moleculas/CampoFormulario.jsx";
import Entrada from "../atomos/Entrada.jsx";
import Boton from "../atomos/Boton.jsx";
import MensajeEstado from "../atomos/MensajeEstado.jsx";
import useConsulta from "../hooks/useConsulta.js";
import { pedir } from "../api.js";

function GestionCategorias() {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [recarga, setRecarga] = useState(0);
    const { datos: categorias, cargando, error } = useConsulta("/api/categorias/", recarga);

    function responderOperacion(respuesta, textoFallo) {
        if (respuesta.ok) {
            setRecarga(recarga + 1);
        } else {
            respuesta.json().then((error) => setMensaje(typeof error.detail === "string" ? error.detail : textoFallo));
        }
    }

    function crear(e) {
        e.preventDefault();
        setMensaje("");
        if (nombre.trim().length < 3) {
            setMensaje("El nombre de la categoría debe tener al menos 3 caracteres");
            return;
        }
        pedir("/api/categorias/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre: nombre.trim(), descripcion: descripcion.trim() }),
        })
            .then((respuesta) => {
                if (respuesta.ok) {
                    setNombre("");
                    setDescripcion("");
                }
                responderOperacion(respuesta, "No se pudo crear la categoría");
            })
            .catch(() => setMensaje("No se pudo conectar con la API"));
    }

    function guardar(id, cambios) {
        setMensaje("");
        pedir("/api/categorias/" + id, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(cambios),
        })
            .then((respuesta) => responderOperacion(respuesta, "No se pudo guardar la categoría"))
            .catch(() => setMensaje("No se pudo conectar con la API"));
    }

    function eliminar(id) {
        setMensaje("");
        pedir("/api/categorias/" + id, { method: "DELETE" })
            .then((respuesta) => responderOperacion(respuesta, "No se pudo eliminar la categoría"))
            .catch(() => setMensaje("No se pudo conectar con la API"));
    }

    return (
        <section>
            <form onSubmit={crear} className="p-6 bg-white border border-linea rounded-2xl">
                <h2 className="mt-0 mb-2 text-xl font-bold">Nueva categoría</h2>
                <div className="grid gap-x-4 md:grid-cols-2">
                    <CampoFormulario id="nombre-categoria" etiqueta="Nombre">
                        <Entrada id="nombre-categoria" tipo="text" valor={nombre} alCambiar={(e) => setNombre(e.target.value)} />
                    </CampoFormulario>
                    <CampoFormulario id="descripcion-categoria" etiqueta="Descripción">
                        <Entrada
                            id="descripcion-categoria"
                            tipo="text"
                            valor={descripcion}
                            alCambiar={(e) => setDescripcion(e.target.value)}
                        />
                    </CampoFormulario>
                </div>
                <Boton texto="Crear categoría" variante="dorado" tipo="submit" />
            </form>
            <h2 className="mt-8 mb-3 text-xl font-bold">Categorías ({categorias.length})</h2>
            <div className="overflow-x-auto bg-white border border-linea rounded-2xl">
                <table className="w-full text-left">
                    <thead className="bg-papel">
                        <tr>
                            <th className="p-3">Nombre</th>
                            <th className="p-3">Descripción</th>
                            <th className="p-3">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categorias.map((categoria) => (
                            <FilaCategoria key={categoria.id} categoria={categoria} alGuardar={guardar} alEliminar={eliminar} />
                        ))}
                    </tbody>
                </table>
            </div>
            {cargando && <MensajeEstado texto="Cargando categorías..." />}
            {error && <MensajeEstado texto={error} error />}
            {mensaje && <MensajeEstado texto={mensaje} error />}
        </section>
    );
}

export default GestionCategorias;
