// =============================================================
// next.config.mjs: la configuracion de Next.js
// QUE hace: activa la EXPORTACION ESTATICA.
// PARA QUE: "npm run build" produce la carpeta out/ con archivos HTML, CSS y
// JavaScript sueltos, que se publican en cualquier sitio de archivos estaticos.
// No hay servidor de Next.js: la pagina solo habla con la API.
// =============================================================

/** @type {import('next').NextConfig} */
const config = {
    // output: "export" = genera archivos estaticos en out/
    output: "export",
    // Cada pagina queda en su carpeta (catalogo/index.html): asi funciona en cualquier hosting
    trailingSlash: true,
    // La optimizacion de imagenes necesita un servidor; con la exportacion estatica se apaga
    images: { unoptimized: true }
};

export default config;
