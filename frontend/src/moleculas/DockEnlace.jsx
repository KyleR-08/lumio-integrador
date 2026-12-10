function DockEnlace({ icono: Icono, etiqueta, activo, alClick }) {
    return (
        <button
            type="button"
            onClick={alClick}
            aria-label={etiqueta}
            className={
                "flex items-center justify-center w-14 h-10 rounded-full cursor-pointer hover:bg-dorado-claro " +
                (activo ? "bg-dorado-claro" : "")
            }
        >
            <Icono className="w-6 h-6 text-vino" />
        </button>
    );
}

export default DockEnlace;
