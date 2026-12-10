import Chip from "../atomos/Chip.jsx";

function FiltroCategorias({ categorias, categoriaActual, alElegir }) {
    return (
        <ul className="flex flex-wrap gap-2 my-4">
            <li>
                <Chip texto="Todo" activo={categoriaActual === ""} alClick={() => alElegir("")} />
            </li>
            {categorias.map((categoria) => (
                <li key={categoria.id}>
                    <Chip
                        texto={categoria.nombre}
                        activo={categoriaActual === categoria.id}
                        alClick={() => alElegir(categoria.id)}
                    />
                </li>
            ))}
        </ul>
    );
}

export default FiltroCategorias;
