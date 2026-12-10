import Insignia from "../atomos/Insignia.jsx";

const tonoPorResultado = { EXITO: "verde", FALLO: "rojo", DENEGADO: "dorado" };

function FilaEvento({ evento }) {
    const fechaConZona = /Z|[+-]\d\d:\d\d$/.test(evento.fecha_hora) ? evento.fecha_hora : evento.fecha_hora + "Z";
    const fecha = new Date(fechaConZona).toLocaleString("es-EC", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });

    return (
        <tr className="border-t border-linea align-top">
            <td className="p-3 whitespace-nowrap">{fecha}</td>
            <td className="p-3 font-bold">{evento.accion}</td>
            <td className="p-3">
                <Insignia texto={evento.resultado} tono={tonoPorResultado[evento.resultado]} />
            </td>
            <td className="p-3">{evento.correo}</td>
            <td className="p-3">{evento.recurso}</td>
            <td className="p-3">{evento.detalle}</td>
        </tr>
    );
}

export default FilaEvento;
