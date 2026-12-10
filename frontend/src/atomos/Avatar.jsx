function Avatar({ iniciales, grande }) {
    return (
        <span
            className={
                "shrink-0 inline-flex items-center justify-center font-extrabold bg-dorado-claro rounded-full " +
                (grande ? "w-20 h-20 text-2xl" : "w-10 h-10")
            }
        >
            {iniciales}
        </span>
    );
}

export default Avatar;
