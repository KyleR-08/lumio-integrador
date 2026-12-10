function FotoImagen({ url, titulo }) {
    return (
        <img
            className="block w-full aspect-square object-cover rounded-2xl"
            src={url}
            alt={titulo}
        />
    );
}

export default FotoImagen;
