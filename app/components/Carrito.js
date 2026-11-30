// =============================================================
// Carrito.js: el carrito de compras
// QUE hace: muestra los productos, el total, el ahorro al mes y en cuantos meses
//           se paga la compra. Tambien vacia el carrito y confirma el pedido.
// PARA QUE: el catalogo le pasa los productos por props; el carrito no llama a la API:
//           cuando se oprime "Confirmar pedido", le avisa al padre con onConfirmar.
// =============================================================

"use client";

import { useState } from "react";
import { pesos } from "../lib/formato";

// items = [{ producto, cantidad }, ...]; enviando = true mientras la API responde
export default function Carrito({ items, enviando, onQuitar, onVaciar, onConfirmar }) {
    // ESTADO LOCAL: el nombre del cliente que se escribe en el campo
    const [cliente, setCliente] = useState("");

    // --- Los calculos del carrito (con lo que mando la API para cada producto) ---
    // reduce: recorre la lista acumulando un valor (empieza en 0)
    // Total = suma de precio x cantidad
    const total = items.reduce((suma, { producto, cantidad }) => suma + producto.precio * cantidad, 0);
    // Ahorro al mes = suma de lo que ahorra cada producto x cantidad
    const ahorroMes = items.reduce((suma, { producto, cantidad }) => suma + producto.ahorroPesosMes * cantidad, 0);
    // Meses para pagar la compra: total / ahorro, redondeado HACIA ARRIBA (con 18.9 meses, 19).
    // toFixed(6) quita el "ruido" de los decimales (4.0000000001 no debe volverse 5)
    const meses = ahorroMes > 0 ? Math.ceil(Number((total / ahorroMes).toFixed(6))) : 0;

    // confirmar: espera la respuesta del padre; si el pedido se guardo, borra el nombre
    async function confirmar() {
        const guardado = await onConfirmar(cliente);
        if (guardado) {
            setCliente("");
        }
    }

    return (
        <aside id="carrito">
            <h2>Carrito</h2>
            <ul>
                {items.map(({ producto, cantidad }) => (
                    <li key={producto.id}>
                        {producto.nombre} × {cantidad}: {pesos(producto.precio * cantidad)}{" "}
                        <button type="button" className="btn btn-link btn-sm p-0 text-danger"
                                onClick={() => onQuitar(producto.id)}>
                            Quitar
                        </button>
                    </li>
                ))}
            </ul>
            <p>Total: {pesos(total)}</p>
            {/* Si el carrito esta vacio, un mensaje; si no, el ahorro y los meses */}
            <p>
                {items.length === 0
                    ? "El carrito está vacío."
                    : `Ahorra ${pesos(ahorroMes)} al mes: la compra se paga sola en ${meses} ${meses === 1 ? "mes" : "meses"}.`}
            </p>

            <label htmlFor="cliente" className="form-label">Nombre del cliente</label>
            <input id="cliente" className="form-control mb-2" placeholder="Ej: María Pérez"
                   value={cliente} onChange={(evento) => setCliente(evento.target.value)} />

            {/* disabled: el boton no se puede oprimir si no hay productos o si ya se esta enviando */}
            <button type="button" className="btn btn-primary btn-sm me-2"
                    disabled={items.length === 0 || enviando} onClick={confirmar}>
                {enviando ? "Enviando..." : "Confirmar pedido"}
            </button>
            <button type="button" className="btn btn-outline-secondary btn-sm"
                    disabled={items.length === 0 || enviando} onClick={onVaciar}>
                Vaciar carrito
            </button>
        </aside>
    );
}
