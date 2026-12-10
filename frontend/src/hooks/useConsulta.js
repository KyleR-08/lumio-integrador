import { useState, useEffect } from "react";
import { pedir } from "../api.js";

function useConsulta(ruta, recarga = 0) {
    const [datos, setDatos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let vigente = true;
        setCargando(true);
        pedir(ruta)
            .then((respuesta) => respuesta.json())
            .then((lista) => {
                if (!vigente) return;
                if (Array.isArray(lista)) {
                    setDatos(lista);
                    setError("");
                } else {
                    setError("No se pudieron cargar los datos");
                }
                setCargando(false);
            })
            .catch(() => {
                if (!vigente) return;
                setError("No se pudo conectar con la API");
                setCargando(false);
            });
        return () => {
            vigente = false;
        };
    }, [ruta, recarga]);

    return { datos, cargando, error };
}

export default useConsulta;
