// =============================================================
// app/contacto/page.js: la pagina /contacto
// QUE hace: el encabezado y el formulario. El formulario es un componente de cliente
//           (FormularioContacto) porque reacciona al envio.
// =============================================================

import Encabezado from "../../components/Encabezado";
import FormularioContacto from "../../components/FormularioContacto";

export const metadata = { title: "Contacto · ElectroVerde" };

export default function Contacto() {
    return (
        <>
            <Encabezado titulo="ElectroVerde · Contacto" subtitulo="Escríbanos: le respondemos sobre productos, precios y ahorro." />
            <main>
                <FormularioContacto />
            </main>
        </>
    );
}
