// =============================================================
// api.js: las funciones que LLAMAN A LA API (con fetch)
// QUE hace: una funcion por cada operacion: listar, crear y borrar productos,
//           crear y listar pedidos.
// PARA QUE: que los componentes no escriban URLs ni fetch: solo usan estas
//           funciones con import. Si la API cambia, se cambia SOLO aqui.
// =============================================================

// La direccion de la API. process.env.NEXT_PUBLIC_API_URL viene de .env.local (si existe);
// ?? = "si no existe, usa lo de la derecha"
const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001/api";

// El encabezado que le dice a la API que el cuerpo viene en JSON
const ENCABEZADOS_JSON = { "Content-Type": "application/json" };

// pedir: hace la peticion y maneja los errores en UN solo lugar.
// Devuelve los datos de la respuesta, o LANZA un Error con un mensaje claro
// (los componentes lo atrapan con try/catch y lo muestran)
async function pedir(ruta, opciones) {
    let respuesta;
    try {
        // fetch: hace la peticion. await: espera la respuesta. Sin opciones = GET
        respuesta = await fetch(`${API}${ruta}`, opciones);
    } catch {
        // fetch solo falla asi cuando NO hay conexion con la API (por ejemplo, esta apagada)
        throw new Error("No se pudo conectar con la API. ¿Está prendida? (npm run dev en la carpeta api)");
    }
    // 204 = hecho, sin cuerpo (el DELETE): no hay JSON que leer
    if (respuesta.status === 204) {
        return null;
    }
    // .json(): convierte el texto JSON en objetos. Si no es JSON, queda null
    const datos = await respuesta.json().catch(() => null);
    // respuesta.ok = true si el codigo es 2xx. Si es 400 o 404, la API explica que esta mal:
    // errores (una lista, join la une) o error (un solo mensaje)
    if (!respuesta.ok) {
        throw new Error(datos?.errores ? datos.errores.join(" ") : datos?.error ?? "La API respondió con un error.");
    }
    return datos;
}

// listarProductos: GET /productos, con el filtro ?categoria= si se eligio una.
// "todas" no se envia: la API devuelve todos
export function listarProductos(categoria) {
    // encodeURIComponent: deja el texto seguro para ir dentro de una URL
    const consulta = categoria && categoria !== "todas" ? `?categoria=${encodeURIComponent(categoria)}` : "";
    return pedir(`/productos${consulta}`);
}

// crearProducto: POST /productos con el producto en el cuerpo
export function crearProducto(producto) {
    return pedir("/productos", {
        method: "POST",
        headers: ENCABEZADOS_JSON,
        // JSON.stringify: convierte el objeto en texto JSON, para enviarlo
        body: JSON.stringify(producto)
    });
}

// eliminarProducto: DELETE /productos/:id
export function eliminarProducto(id) {
    return pedir(`/productos/${id}`, { method: "DELETE" });
}

// crearPedido: POST /pedidos. pedido = { cliente, items: [{ productoId, cantidad }] }
export function crearPedido(pedido) {
    return pedir("/pedidos", {
        method: "POST",
        headers: ENCABEZADOS_JSON,
        body: JSON.stringify(pedido)
    });
}

// listarPedidos: GET /pedidos
export function listarPedidos() {
    return pedir("/pedidos");
}
