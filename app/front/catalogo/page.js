// =============================================================
// app/catalogo/page.js: la pagina /catalogo
// QUE hace: solo pone el titulo de la pestana y muestra VistaCatalogo.
// PARA QUE: esta pagina es un componente de SERVIDOR (por eso puede definir "metadata"),
//           y la parte interactiva vive en VistaCatalogo, que es de cliente.
// =============================================================

import VistaCatalogo from "../../components/VistaCatalogo";

export const metadata = { title: "ElectroVerde · Catálogo" };

export default function Catalogo() {
    return <VistaCatalogo />;
}
