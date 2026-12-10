import Entrada from "../atomos/Entrada.jsx";

function BuscadorImagenes({ texto, alCambiar, alBuscar }) {
    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                alBuscar();
            }}
            className="mt-4"
        >
            <Entrada
                id="buscador"
                tipo="search"
                valor={texto}
                alCambiar={alCambiar}
                placeholder="Buscar imágenes"
            />
        </form>
    );
}

export default BuscadorImagenes;
