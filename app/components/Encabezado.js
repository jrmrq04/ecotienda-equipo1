// =============================================================
// Encabezado.js: el encabezado verde con el logo, el titulo y el menu
// QUE hace: dibuja el encabezado igual en todas las paginas.
// PARA QUE: no repetir el mismo HTML en cada pagina: un COMPONENTE de React
//           que se usa con <Encabezado titulo="..." subtitulo="..." />
// =============================================================

// "use client": este componente usa un hook (usePathname), que solo existe en el navegador
"use client";

// Link: el enlace de Next.js (cambia de pagina sin recargar todo)
import Link from "next/link";
// usePathname: dice en que pagina esta el usuario ("/catalogo")
import { usePathname } from "next/navigation";

// Los enlaces del menu: una lista de objetos, igual que los productos de la EA2
const ENLACES = [
    { href: "/front/", texto: "Inicio" },
    { href: "/front/catalogo", texto: "Catálogo" },
    { href: "/front/admin", texto: "Administración" },
    { href: "/front/nosotros", texto: "Nosotros" },
    { href: "/front/contacto", texto: "Contacto" }
];

// PROPS: los datos que el componente recibe. Con DESESTRUCTURACION, { titulo, subtitulo }
// saca las dos propiedades del objeto props en una sola linea
export default function Encabezado({ titulo, subtitulo }) {
    // La pagina actual, sin la barra del final ("/catalogo/" -> "/catalogo"). "" -> "/"
    const ruta = usePathname().replace(/\/$/, "") || "/";

    // Lo que devuelve un componente es JSX: HTML escrito dentro de JavaScript.
    // Lo que va entre llaves { } es JavaScript
    return (
        <header className="encabezado">
            {/* className en vez de class: asi se escribe en JSX */}
            <div className="marca">
                {/* El logo: un SVG dibujado con codigo (un circulo y un rayo) */}
                <svg className="logo" viewBox="0 0 48 48" role="img" aria-label="Logo de ElectroVerde">
                    <circle className="logo-fondo" cx="24" cy="24" r="22" />
                    <path className="logo-rayo" d="M27 6 14 27h8l-3 15 15-22h-9z" />
                </svg>
                <h1>{titulo}</h1>
            </div>
            <p>{subtitulo}</p>
            <nav className="menu">
                {/* map: convierte cada elemento de la lista en un enlace. key = un dato unico
                    que React necesita para distinguir un elemento de otro dentro de una lista.
                    aria-current="page" marca el enlace de la pagina actual (el CSS lo resalta);
                    undefined = el atributo no se escribe */}
                {ENLACES.map(({ href, texto }) => (
                    <Link key={href} href={href} aria-current={ruta === href ? "page" : undefined}>
                        {texto}
                    </Link>
                ))}
            </nav>
        </header>
    );
}
