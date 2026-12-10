function AreaTexto({ id, valor, alCambiar }) {
    return (
        <textarea
            id={id}
            rows="4"
            value={valor}
            onChange={alCambiar}
            className="w-full px-4 py-3 bg-white border border-linea rounded-lg focus:outline-3 focus:outline-dorado"
        ></textarea>
    );
}

export default AreaTexto;
