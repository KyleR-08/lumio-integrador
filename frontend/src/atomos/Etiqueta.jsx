function Etiqueta({ id, texto }) {
    return (
        <label htmlFor={id} className="block mt-4 mb-2 font-bold">
            {texto}
        </label>
    );
}

export default Etiqueta;
