function Entrada({ id, tipo, valor, alCambiar, placeholder, accept }) {
    return (
        <input
            id={id}
            type={tipo}
            value={valor}
            onChange={alCambiar}
            placeholder={placeholder}
            accept={accept}
            className="w-full px-4 py-3 bg-white border border-linea rounded-lg focus:outline-3 focus:outline-dorado"
        />
    );
}

export default Entrada;
