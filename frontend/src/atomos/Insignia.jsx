const tonos = {
    dorado: "bg-dorado-claro",
    verde: "bg-green-100 text-green-800",
    rojo: "bg-red-100 text-red-800",
    gris: "bg-papel text-gris",
};

function Insignia({ texto, tono }) {
    return (
        <span className={"inline-block px-3 py-1 text-sm font-bold rounded-full " + (tonos[tono] || tonos.gris)}>
            {texto}
        </span>
    );
}

export default Insignia;
