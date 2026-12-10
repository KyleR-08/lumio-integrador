import { useState } from "react";
import FormularioNuevoUsuario from "../organismos/FormularioNuevoUsuario.jsx";
import TablaUsuarios from "../organismos/TablaUsuarios.jsx";

function PanelAdministradorPage({ usuario }) {
    const [versionDeLaLista, setVersionDeLaLista] = useState(0);

    return (
        <main className="max-w-6xl mx-auto px-4 pt-6 pb-24">
            <h1 className="mb-2 text-3xl font-extrabold">Panel del administrador</h1>
            <p className="mb-6 text-gris">Crea usuarios, asigna roles y activa o desactiva cuentas.</p>
            <FormularioNuevoUsuario alCrear={() => setVersionDeLaLista(versionDeLaLista + 1)} />
            <TablaUsuarios usuarioActual={usuario} version={versionDeLaLista} />
        </main>
    );
}

export default PanelAdministradorPage;
