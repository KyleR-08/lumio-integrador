const variantes = {
    dorado: "bg-dorado text-vino hover:bg-dorado-claro",
    oscuro: "w-full bg-vino text-white hover:bg-dorado hover:text-vino",
    contorno: "bg-transparent border-vino hover:bg-vino hover:text-white",
};

function Boton({ texto, variante, tipo, alClick, deshabilitado }) {
    return (
        <button
            type={tipo || "button"}
            onClick={alClick}
            disabled={deshabilitado}
            className={
                "inline-block mt-6 px-6 py-3 font-bold text-center border border-transparent rounded-lg cursor-pointer focus-visible:outline-3 focus-visible:outline-dorado disabled:opacity-60 " +
                variantes[variante]
            }
        >
            {texto}
        </button>
    );
}

export default Boton;
