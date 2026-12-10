function EnlaceNav({ texto, activo, alClick }) {
    return (
        <button
            type="button"
            onClick={alClick}
            className={
                "pb-1 font-bold border-b-2 cursor-pointer hover:border-dorado " +
                (activo ? "border-dorado" : "border-transparent")
            }
        >
            {texto}
        </button>
    );
}

export default EnlaceNav;
