function Seleccion({ id, valor, alCambiar, opciones, textoInicial }) {
    return (
        <select
            id={id}
            value={valor}
            onChange={alCambiar}
            className="w-full px-4 py-3 bg-white border border-linea rounded-lg focus:outline-3 focus:outline-dorado"
        >
            <option value="" disabled>
                {textoInicial}
            </option>
            {opciones.map((opcion) => (
                <option key={opcion.id} value={opcion.id}>
                    {opcion.nombre}
                </option>
            ))}
        </select>
    );
}

export default Seleccion;
