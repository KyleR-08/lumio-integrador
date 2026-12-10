import { useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario.jsx";
import Entrada from "../atomos/Entrada.jsx";
import AreaTexto from "../atomos/AreaTexto.jsx";
import Seleccion from "../atomos/Seleccion.jsx";
import Boton from "../atomos/Boton.jsx";
import MensajeEstado from "../atomos/MensajeEstado.jsx";
import useConsulta from "../hooks/useConsulta.js";
import { pedir } from "../api.js";

const tiposPermitidos = ["image/jpeg", "image/png", "image/webp"];

function FormularioRegistro({ usuario, alTerminar }) {
    const { datos: categorias } = useConsulta("/api/categorias/");
    const [archivo, setArchivo] = useState(null);
    const [titulo, setTitulo] = useState("");
    const [categoriaId, setCategoriaId] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [errores, setErrores] = useState({});
    const [mensaje, setMensaje] = useState("");
    const [enviando, setEnviando] = useState(false);

    function validar() {
        const nuevos = {};
        if (!archivo) {
            nuevos.archivo = "Selecciona una imagen";
        } else if (!tiposPermitidos.includes(archivo.type)) {
            nuevos.archivo = "Solo se permiten imágenes JPG, PNG o WEBP";
        } else if (archivo.size > 10 * 1024 * 1024) {
            nuevos.archivo = "La imagen supera los 10 MB";
        }
        if (titulo.trim().length < 3) {
            nuevos.titulo = "El título debe tener al menos 3 caracteres";
        }
        if (!categoriaId) {
            nuevos.categoria = "Selecciona una categoría";
        }
        return nuevos;
    }

    function enviar(e) {
        e.preventDefault();
        const nuevos = validar();
        setErrores(nuevos);
        setMensaje("");
        if (Object.keys(nuevos).length > 0) {
            return;
        }
        const datos = new FormData();
        datos.append("archivo", archivo);
        datos.append("titulo", titulo.trim());
        datos.append("categoria_id", categoriaId);
        datos.append("descripcion", descripcion);
        datos.append("usuario_id", usuario.id);
        setEnviando(true);
        pedir("/api/imagenes/", { method: "POST", body: datos })
            .then((respuesta) => {
                if (respuesta.ok) {
                    alTerminar();
                } else {
                    setEnviando(false);
                    respuesta.json().then((error) => {
                        setMensaje(typeof error.detail === "string" ? error.detail : "Revisa los datos del formulario");
                    });
                }
            })
            .catch(() => {
                setEnviando(false);
                setMensaje("No se pudo conectar con la API");
            });
    }

    return (
        <form onSubmit={enviar}>
            <CampoFormulario id="imagen" etiqueta="Imagen (JPG, PNG o WEBP · máximo 10 MB)" error={errores.archivo}>
                <Entrada
                    id="imagen"
                    tipo="file"
                    accept="image/jpeg,image/png,image/webp"
                    alCambiar={(e) => setArchivo(e.target.files[0] || null)}
                />
            </CampoFormulario>
            <CampoFormulario id="titulo" etiqueta="Título o nombre" error={errores.titulo}>
                <Entrada
                    id="titulo"
                    tipo="text"
                    valor={titulo}
                    alCambiar={(e) => setTitulo(e.target.value)}
                    placeholder="Ej. Quiet workspace"
                />
            </CampoFormulario>
            <CampoFormulario id="categoria" etiqueta="Categoría" error={errores.categoria}>
                <Seleccion
                    id="categoria"
                    valor={categoriaId}
                    alCambiar={(e) => setCategoriaId(e.target.value)}
                    opciones={categorias}
                    textoInicial="Seleccionar categoría"
                />
            </CampoFormulario>
            <CampoFormulario id="descripcion" etiqueta="Descripción">
                <AreaTexto
                    id="descripcion"
                    valor={descripcion}
                    alCambiar={(e) => setDescripcion(e.target.value)}
                />
            </CampoFormulario>
            <Boton texto={enviando ? "Registrando..." : "Registrar imagen"} variante="dorado" tipo="submit" deshabilitado={enviando} />
            {mensaje && <MensajeEstado texto={mensaje} error />}
        </form>
    );
}

export default FormularioRegistro;
