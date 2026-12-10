import BotonTabla from "../atomos/BotonTabla.jsx";

function FilaImagenEditor({ imagen, alVer, alEliminar }) {
    return (
        <tr className="border-t border-linea">
            <td className="p-3">
                <img src={imagen.url} alt={imagen.titulo} className="w-16 h-16 object-cover rounded-lg" />
            </td>
            <td className="p-3 font-bold">{imagen.titulo}</td>
            <td className="p-3">{imagen.categoria_nombre}</td>
            <td className="p-3">{imagen.usuario_nombre}</td>
            <td className="p-3">
                <div className="flex gap-2">
                    <BotonTabla texto="Ver" alClick={() => alVer(imagen.id)} />
                    <BotonTabla texto="Eliminar" peligro alClick={() => alEliminar(imagen.id)} />
                </div>
            </td>
        </tr>
    );
}

export default FilaImagenEditor;
