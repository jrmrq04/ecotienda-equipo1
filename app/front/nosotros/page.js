// =============================================================
// app/nosotros/page.js: la pagina /nosotros
// QUE hace: una tarjeta por integrante del equipo, con su nombre y su rol.
// PARA QUE: presentar al equipo. Es contenido fijo: no llama a la API.
// =============================================================

import Encabezado from "../../components/Encabezado";

export const metadata = { title: "Nosotros · ElectroVerde" };

// El equipo: una lista de objetos, igual que los productos. Para agregar a otro integrante,
// se agrega un objeto aqui y la pagina dibuja su tarjeta sola
const EQUIPO = [
    { nombre: "Jairo Alberto Marquez Mejia", rol: "Líder del proyecto y diseño de la tienda." }
];

export default function Nosotros() {
    return (
        <>
            <Encabezado titulo="ElectroVerde · Nosotros" subtitulo="El equipo que hizo ElectroVerde." />
            <main>
                <section>
                    <h2>Nuestro equipo</h2>
                    <div className="tarjetas">
                        {/* Una tarjeta por integrante. {" "} no hace falta: cada dato va en su propia etiqueta */}
                        {EQUIPO.map(({ nombre, rol }, posicion) => (
                            <article className="tarjeta" key={nombre}>
                                <span className="categoria">Integrante {posicion + 1}</span>
                                <h3>{nombre}</h3>
                                <p>Rol: {rol}</p>
                            </article>
                        ))}
                    </div>
                </section>
            </main>
        </>
    );
}
