function BotonTabla({ texto, alClick, peligro, deshabilitado }) {
    return (
        <button
            type="button"
            onClick={alClick}
            disabled={deshabilitado}
            className={
                "px-3 py-1 text-sm font-bold border rounded-lg cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed " +
                (peligro
                    ? "border-red-700 text-red-700 hover:bg-red-700 hover:text-white"
                    : "border-vino text-vino hover:bg-vino hover:text-white")
            }
        >
            {texto}
        </button>
    );
}

export default BotonTabla;
