// =============================================================
// TarjetaProducto.js: la tarjeta de UN producto del catalogo
// QUE hace: muestra el nombre, el precio y cuanto ahorra el producto.
// PARA QUE: el catalogo usa este componente una vez por cada producto.
// Los calculos (ahorro, meses) NO se hacen aqui: los manda la API.
// =============================================================

import { nombreCategoria, pesos } from "../lib/formato";

// Props: producto (un objeto de la API) y onAgregar (una FUNCION que el padre le da
// para avisarle que se oprimio el boton)
export default function TarjetaProducto({ producto, onAgregar }) {
    // DESESTRUCTURACION: saca de producto las propiedades que se van a usar
    const { nombre, categoria, precio, wattsAntes, ahorroKwhMes, ahorroPesosMes, mesesRecuperacion } = producto;

    return (
        <article className="tarjeta">
            <span className="categoria">{nombreCategoria(categoria)}</span>
            <h3>{nombre}</h3>
            <p>
                Reemplaza un equipo de {wattsAntes} W.{" "}
                Ahorra <span className="ahorro">{ahorroKwhMes.toFixed(1)} kWh</span> al mes.
            </p>
            <p className="precio">{pesos(precio)}</p>
            <p>Ahorro al mes: <span className="ahorro">{pesos(ahorroPesosMes)}</span></p>
            <p>Se paga sola en {mesesRecuperacion} {mesesRecuperacion === 1 ? "mes" : "meses"}.</p>
            {/* onClick: lo que pasa al hacer clic. () => onAgregar(producto) es una funcion flecha
                que llama a onAgregar con ESTE producto */}
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onAgregar(producto)}>
                Agregar al carrito
            </button>
        </article>
    );
}
