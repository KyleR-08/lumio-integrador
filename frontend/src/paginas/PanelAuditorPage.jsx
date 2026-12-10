import TablaAuditoria from "../organismos/TablaAuditoria.jsx";

function PanelAuditorPage() {
    return (
        <main className="max-w-6xl mx-auto px-4 pt-6 pb-24">
            <h1 className="mb-2 text-3xl font-extrabold">Panel del auditor</h1>
            <p className="text-gris">Registro de eventos de Lumio: accesos, denegaciones y cambios. Es de solo lectura.</p>
            <TablaAuditoria />
        </main>
    );
}

export default PanelAuditorPage;
