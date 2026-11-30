// =============================================================
// app/admin/page.js: la pagina /admin
// QUE hace: solo pone el titulo de la pestana y muestra VistaAdmin.
// =============================================================

import VistaAdmin from "../../components/VistaAdmin";

export const metadata = { title: "Administración · ElectroVerde" };

export default function Admin() {
    return <VistaAdmin />;
}
