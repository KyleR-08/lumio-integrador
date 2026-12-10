import { useState, useEffect } from "react";
import { pedir } from "../api.js";
import { puedeGuardarImagenes } from "../roles.js";

function useGuardados(usuario) {
    const [idsGuardados, setIdsGuardados] = useState([]);
    const puedeGuardar = Boolean(usuario) && puedeGuardarImagenes(usuario);
    const usuarioId = usuario ? usuario.id : null;

    useEffect(() => {
        setIdsGuardados([]);
        if (!puedeGuardar) return;
        pedir("/api/guardados/")
            .then((respuesta) => respuesta.json())
            .then((lista) => {
                if (Array.isArray(lista)) {
                    setIdsGuardados(lista.map((imagen) => imagen.id));
                }
            })
            .catch(() => setIdsGuardados([]));
    }, [puedeGuardar, usuarioId]);

    function alternarGuardado(imagenId) {
        const yaGuardada = idsGuardados.includes(imagenId);
        if (yaGuardada) {
            setIdsGuardados(idsGuardados.filter((id) => id !== imagenId));
        } else {
            setIdsGuardados([...idsGuardados, imagenId]);
        }
        pedir("/api/guardados/" + imagenId, { method: yaGuardada ? "DELETE" : "POST" })
            .then((respuesta) => {
                if (!respuesta.ok) throw new Error();
            })
            .catch(() => {
                setIdsGuardados((actuales) =>
                    yaGuardada ? [...actuales, imagenId] : actuales.filter((id) => id !== imagenId)
                );
            });
    }

    return { idsGuardados, alternarGuardado, puedeGuardar };
}

export default useGuardados;
