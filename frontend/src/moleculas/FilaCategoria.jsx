import { useState } from "react";
import BotonTabla from "../atomos/BotonTabla.jsx";
import Entrada from "../atomos/Entrada.jsx";

function FilaCategoria({ categoria, alGuardar, alEliminar }) {
    const [enEdicion, setEnEdicion] = useState(false);
    const [nombre, setNombre] = useState(categoria.nombre);
    const [descripcion, setDescripcion] = useState(categoria.descripcion);

    function guardar() {
        alGuardar(categoria.id, { nombre: nombre.trim(), descripcion: descripcion.trim() });
        setEnEdicion(false);
    }

    function cancelar() {
        setNombre(categoria.nombre);
        setDescripcion(categoria.descripcion);
        setEnEdicion(false);
    }

    return (
        <tr className="border-t border-linea">
            <td className="p-3 font-bold">
                {enEdicion ? (
                    <Entrada id={"nombre-" + categoria.id} tipo="text" valor={nombre} alCambiar={(e) => setNombre(e.target.value)} />
                ) : (
                    categoria.nombre
                )}
            </td>
            <td className="p-3">
                {enEdicion ? (
                    <Entrada
                        id={"descripcion-" + categoria.id}
                        tipo="text"
                        valor={descripcion}
                        alCambiar={(e) => setDescripcion(e.target.value)}
                    />
                ) : (
                    categoria.descripcion
                )}
            </td>
            <td className="p-3">
                <div className="flex gap-2">
                    {enEdicion ? (
                        <>
                            <BotonTabla texto="Guardar" alClick={guardar} deshabilitado={nombre.trim().length < 3} />
                            <BotonTabla texto="Cancelar" alClick={cancelar} />
                        </>
                    ) : (
                        <>
                            <BotonTabla texto="Editar" alClick={() => setEnEdicion(true)} />
                            <BotonTabla texto="Eliminar" peligro alClick={() => alEliminar(categoria.id)} />
                        </>
                    )}
                </div>
            </td>
        </tr>
    );
}

export default FilaCategoria;
