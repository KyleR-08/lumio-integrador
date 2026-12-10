import { FaBookmark, FaRegBookmark } from "react-icons/fa6";

function BotonGuardar({ guardada, alClick, conTexto }) {
    const Icono = guardada ? FaBookmark : FaRegBookmark;
    return (
        <button
            type="button"
            onClick={alClick}
            aria-pressed={guardada}
            aria-label={guardada ? "Quitar de guardados" : "Guardar imagen"}
            className={
                "inline-flex items-center gap-2 font-bold rounded-full cursor-pointer focus-visible:outline-3 focus-visible:outline-dorado " +
                (conTexto
                    ? "mt-6 px-6 py-3 rounded-lg border border-vino " +
                      (guardada ? "bg-vino text-white" : "bg-transparent text-vino hover:bg-vino hover:text-white")
                    : "p-3 shadow " +
                      (guardada ? "bg-vino text-white" : "bg-white text-vino hover:bg-dorado-claro"))
            }
        >
            <Icono />
            {conTexto && (guardada ? "Guardada" : "Guardar")}
        </button>
    );
}

export default BotonGuardar;
