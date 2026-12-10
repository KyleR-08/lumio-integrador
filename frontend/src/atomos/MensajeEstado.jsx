function MensajeEstado({ texto, error }) {
    return (
        <p role={error ? "alert" : "status"} className={"mt-4 " + (error ? "text-red-700 font-bold" : "text-gris")}>
            {texto}
        </p>
    );
}

export default MensajeEstado;
