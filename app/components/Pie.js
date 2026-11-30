// =============================================================
// Pie.js: el pie de pagina, igual en todas las paginas
// QUE hace: muestra la fuente de los precios y el curso.
// PARA QUE: se pone UNA vez en app/layout.js y aparece en todas las paginas.
// =============================================================

export default function Pie() {
    return (
        <footer className="pie">
            {/* target="_blank": se abre en otra pestana; rel="noopener noreferrer" lo hace mas seguro */}
            <p>
                Fuente de los precios: <a href="https://www.xm.com.co" target="_blank" rel="noopener noreferrer">XM</a>.
                {" "}Los productos y sus precios son de ejemplo.
            </p>
            <p>ElectroVerde · Ingeniería Web I · IU Digital de Antioquia · 2026-2</p>
        </footer>
    );
}
