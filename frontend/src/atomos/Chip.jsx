function Chip({ texto, activo, alClick }) {
    return (
        <button
            type="button"
            onClick={alClick}
            className={
                "px-4 py-2 font-bold border border-linea rounded-full cursor-pointer hover:bg-dorado-claro " +
                (activo ? "bg-dorado-claro" : "bg-white")
            }
        >
            {texto}
        </button>
    );
}

export default Chip;
