// =============================================================
// layout.js: el MARCO de todas las paginas
// QUE hace: define el <html> y el <body> una sola vez, carga Bootstrap, los estilos
//           propios y la fuente, y pone el pie de pagina. Lo que cambia (cada pagina)
//           entra por "children".
// PARA QUE: no repetir lo comun en cada pagina.
// =============================================================

// ORDEN IMPORTANTE: primero Bootstrap y despues globals.css, para que los estilos propios
// se apliquen ENCIMA de los de Bootstrap (igual que en la EA2)
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
// next/font: descarga la fuente de Google al hacer el build y la sirve junto con la pagina
import { Poppins } from "next/font/google";
import Pie from "../components/Pie";

// La fuente Poppins: grosor normal (400) y negrilla (700)
const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"], display: "swap" });

// metadata: el titulo de la pestana. template: cada pagina agrega su nombre ("Catálogo · ElectroVerde")
export const metadata = {
    title: {
        default: "ElectroVerde: equipos que ahorran energía",
        template: "%s · ElectroVerde"
    },
    description: "Tienda de equipos que gastan menos energía, para pagar menos en tiempos de El Niño."
};

// children = la pagina que se esta mostrando
export default function RootLayout({ children }) {
    return (
        <html lang="es">
            <body className={poppins.className}>
                {/* container py-3: centra el contenido y deja espacio arriba y abajo (Bootstrap) */}
                <div className="container py-3">
                    {children}
                    <Pie />
                </div>
            </body>
        </html>
    );
}
