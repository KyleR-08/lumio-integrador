import { useState, useEffect } from "react";
import FilaEvento from "../moleculas/FilaEvento.jsx";
import Chip from "../atomos/Chip.jsx";
import Boton from "../atomos/Boton.jsx";
import MensajeEstado from "../atomos/MensajeEstado.jsx";
import { pedir } from "../api.js";

const filtrosDeResultado = [
    { valor: "", texto: "Todos" },
    { valor: "EXITO", texto: "Éxito" },
    { valor: "FALLO", texto: "Fallo" },
    { valor: "DENEGADO", texto: "Denegado" },
];

function TablaAuditoria() {
    const [eventos, setEventos] = useState([]);
    const [resultado, setResultado] = useState("");
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState("");
    const [recarga, setRecarga] = useState(0);

    useEffect(() => {
        let ruta = "/api/auditoria/?limite=100";
        if (resultado) {
            ruta = ruta + "&resultado=" + resultado;
        }
        pedir(ruta)
            .then((respuesta) => respuesta.json())
            .then((lista) => {
                if (Array.isArray(lista)) {
                    setEventos(lista);
                    setMensaje("");
                } else {
                    setMensaje("No se pudo cargar el registro de auditoría");
                }
                setCargando(false);
            })
            .catch(() => {
                setMensaje("No se pudo conectar con la API");
                setCargando(false);
            });
    }, [resultado, recarga]);

    function elegirResultado(valor) {
        setCargando(true);
        setResultado(valor);
    }

    function actualizar() {
        setCargando(true);
        setRecarga(recarga + 1);
    }

    return (
        <section>
            <div className="flex flex-wrap items-center gap-3 my-4">
                {filtrosDeResultado.map((filtro) => (
                    <Chip
                        key={filtro.valor}
                        texto={filtro.texto}
                        activo={resultado === filtro.valor}
                        alClick={() => elegirResultado(filtro.valor)}
                    />
                ))}
                <Boton texto="Actualizar" variante="contorno" alClick={actualizar} />
            </div>
            <div className="overflow-x-auto bg-white border border-linea rounded-2xl">
                <table className="w-full text-left text-sm">
                    <thead className="bg-papel">
                        <tr>
                            <th className="p-3">Fecha</th>
                            <th className="p-3">Acción</th>
                            <th className="p-3">Resultado</th>
                            <th className="p-3">Correo</th>
                            <th className="p-3">Recurso</th>
                            <th className="p-3">Detalle</th>
                        </tr>
                    </thead>
                    <tbody>
                        {eventos.map((evento) => (
                            <FilaEvento key={evento.id} evento={evento} />
                        ))}
                    </tbody>
                </table>
            </div>
            {cargando && <MensajeEstado texto="Cargando eventos..." />}
            {!cargando && eventos.length === 0 && !mensaje && <MensajeEstado texto="No hay eventos con ese filtro" />}
            {mensaje && <MensajeEstado texto={mensaje} error />}
        </section>
    );
}

export default TablaAuditoria;
