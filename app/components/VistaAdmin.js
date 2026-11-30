// =============================================================
// VistaAdmin.js: la pagina de administracion
// QUE hace: un formulario para CREAR un producto (POST), una tabla para BORRARLOS
//           (DELETE) y la lista de pedidos recibidos (GET).
// PARA QUE: administrar la tienda sin tocar la base de datos. El frontend no valida:
//           si algo esta mal, la API responde 400 y aqui solo se muestra el mensaje.
// =============================================================

"use client";

import { useEffect, useState } from "react";
import Encabezado from "./Encabezado";
import { crearProducto, eliminarProducto, listarPedidos, listarProductos } from "../lib/api";
import { fechaCorta, nombreCategoria, pesos } from "../lib/formato";

// El formulario vacio. Los campos numericos empiezan en "" (texto) porque asi los entrega un <input>
const FORMULARIO_VACIO = {
    nombre: "",
    categoria: "iluminacion",
    precio: "",
    wattsAntes: "",
    wattsDespues: "",
    horasDia: ""
};

export default function VistaAdmin() {
    const [productos, setProductos] = useState([]);
    const [pedidos, setPedidos] = useState([]);
    const [formulario, setFormulario] = useState(FORMULARIO_VACIO);
    const [aviso, setAviso] = useState(null);       // { tipo, texto }
    const [enviando, setEnviando] = useState(false);
    // version: un contador. Cada vez que sube, el useEffect de abajo vuelve a pedir los datos.
    // Asi, despues de crear o borrar, la tabla se actualiza
    const [version, setVersion] = useState(0);

    // Pide los productos y los pedidos a la API: al abrir la pagina y cada vez que cambia "version"
    useEffect(() => {
        let vigente = true;
        async function cargar() {
            try {
                // Promise.all: hace las dos peticiones a la vez y espera a que lleguen las dos
                const [listaProductos, listaPedidos] = await Promise.all([listarProductos("todas"), listarPedidos()]);
                if (vigente) {
                    setProductos(listaProductos);
                    setPedidos(listaPedidos);
                }
            } catch (falla) {
                // La API no respondio: mensaje claro
                if (vigente) {
                    setAviso({ tipo: "error", texto: falla.message });
                }
            }
        }
        cargar();
        return () => {
            vigente = false;
        };
    }, [version]);

    // cambiarCampo: se ejecuta con cada letra escrita en cualquier campo del formulario.
    // evento.target.name = el atributo name del campo (nombre, precio...); .value = lo escrito.
    // [nombre]: valor = "propiedad calculada": cambia SOLO esa propiedad del formulario
    function cambiarCampo(evento) {
        const { name, value } = evento.target;
        setFormulario({ ...formulario, [name]: value });
    }

    // guardar: se ejecuta al enviar el formulario. POST /productos
    async function guardar(evento) {
        // preventDefault: evita que el navegador recargue la pagina al enviar el formulario
        evento.preventDefault();
        setEnviando(true);
        try {
            // Number(...) convierte el texto del campo en numero: "20" -> 20. Un campo vacio da 0:
            // la API lo rechaza con 400 y dice por que
            const creado = await crearProducto({
                nombre: formulario.nombre,
                categoria: formulario.categoria,
                precio: Number(formulario.precio),
                wattsAntes: Number(formulario.wattsAntes),
                wattsDespues: Number(formulario.wattsDespues),
                horasDia: Number(formulario.horasDia)
            });
            setAviso({ tipo: "exito", texto: `Producto "${creado.nombre}" creado con el id ${creado.id}.` });
            setFormulario(FORMULARIO_VACIO);
            // Sube la version: el useEffect vuelve a pedir los datos
            setVersion((v) => v + 1);
        } catch (falla) {
            // 400: la API explica que esta mal
            setAviso({ tipo: "error", texto: falla.message });
        } finally {
            setEnviando(false);
        }
    }

    // borrar: pide confirmacion y envia DELETE /productos/:id
    async function borrar(producto) {
        // confirm: ventana con Aceptar y Cancelar. Si cancela, no hace nada
        if (!window.confirm(`¿Eliminar el producto "${producto.nombre}"?`)) {
            return;
        }
        try {
            await eliminarProducto(producto.id);
            setAviso({ tipo: "exito", texto: `Producto "${producto.nombre}" eliminado.` });
            setVersion((v) => v + 1);
        } catch (falla) {
            setAviso({ tipo: "error", texto: falla.message });
        }
    }

    return (
        <>
            <Encabezado titulo="ElectroVerde · Administración" subtitulo="Cree y elimine productos, y vea los pedidos que llegaron." />
            <main>
                {aviso && (
                    <div className={`alert ${aviso.tipo === "exito" ? "alert-success" : "alert-danger"}`} role="alert">
                        {aviso.texto}
                    </div>
                )}

                <section id="intro">
                    <h2>Nuevo producto</h2>
                    {/* onSubmit: lo que pasa al enviar el formulario. row g-3: la grilla de Bootstrap */}
                    <form className="row g-3 align-items-end" onSubmit={guardar}>
                        <div className="col-12 col-md-4">
                            <label htmlFor="nombre" className="form-label">Nombre</label>
                            <input id="nombre" name="nombre" className="form-control" placeholder="Cargador solar portátil"
                                value={formulario.nombre} onChange={cambiarCampo} />
                        </div>
                        <div className="col-12 col-md-3">
                            <label htmlFor="categoria" className="form-label">Categoría</label>
                            <select id="categoria" name="categoria" className="form-select"
                                value={formulario.categoria} onChange={cambiarCampo}>
                                <option value="iluminacion">Iluminación</option>
                                <option value="electrodomesticos">Electrodomésticos</option>
                                <option value="solar">Energía solar</option>
                            </select>
                        </div>
                        <div className="col-12 col-md-3">
                            <label htmlFor="precio" className="form-label">Precio (COP)</label>
                            <input id="precio" name="precio" type="number" min="1" className="form-control" placeholder="120000"
                                value={formulario.precio} onChange={cambiarCampo} />
                        </div>
                        <div className="col-6 col-md-2">
                            <label htmlFor="wattsAntes" className="form-label">W viejo</label>
                            <input id="wattsAntes" name="wattsAntes" type="number" min="1" className="form-control" placeholder="60"
                                value={formulario.wattsAntes} onChange={cambiarCampo} />
                        </div>
                        <div className="col-6 col-md-2">
                            <label htmlFor="wattsDespues" className="form-label">W nuevo</label>
                            <input id="wattsDespues" name="wattsDespues" type="number" min="0" className="form-control" placeholder="9"
                                value={formulario.wattsDespues} onChange={cambiarCampo} />
                        </div>
                        <div className="col-6 col-md-2">
                            <label htmlFor="horasDia" className="form-label">Horas al día</label>
                            <input id="horasDia" name="horasDia" type="number" min="0.5" step="0.5" className="form-control" placeholder="5"
                                value={formulario.horasDia} onChange={cambiarCampo} />
                        </div>
                        <div className="col-6 col-md-3 d-flex gap-2">
                            <button type="submit" className="btn btn-primary" disabled={enviando}>
                                {enviando ? "Guardando..." : "Guardar"}
                            </button>
                            <button type="button" className="btn btn-outline-secondary"
                                onClick={() => setFormulario(FORMULARIO_VACIO)}>
                                Cancelar
                            </button>
                        </div>
                    </form>
                </section>

                <section className="card shadow-sm mb-4">
                    <div className="card-body">
                        <h2 className="h5 card-title">Productos</h2>
                        {/* table-responsive: en el celular, la tabla se desliza de lado */}
                        <div className="table-responsive">
                            <table className="table table-striped table-hover align-middle">
                                <thead className="table-primary">
                                    <tr>
                                        <th>Id</th>
                                        <th>Nombre</th>
                                        <th>Categoría</th>
                                        <th className="text-end">Precio</th>
                                        <th className="text-end">Ahorro al mes</th>
                                        <th className="text-end">Meses</th>
                                        <th>Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {productos.map((producto) => (
                                        <tr key={producto.id}>
                                            <td>{producto.id}</td>
                                            <td>{producto.nombre}</td>
                                            <td>{nombreCategoria(producto.categoria)}</td>
                                            <td className="text-end">{pesos(producto.precio)}</td>
                                            <td className="text-end ahorro">{pesos(producto.ahorroPesosMes)}</td>
                                            <td className="text-end">{producto.mesesRecuperacion}</td>
                                            <td>
                                                <button type="button" className="btn btn-sm btn-outline-danger"
                                                    onClick={() => borrar(producto)}>
                                                    Eliminar
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <section className="card shadow-sm">
                    <div className="card-body">
                        <h2 className="h5 card-title">Pedidos recibidos</h2>
                        {pedidos.length === 0 ? (
                            <p>Todavía no hay pedidos.</p>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-striped align-middle">
                                    <thead className="table-primary">
                                        <tr>
                                            <th>Pedido</th>
                                            <th>Fecha</th>
                                            <th>Cliente</th>
                                            <th>Productos</th>
                                            <th className="text-end">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pedidos.map((pedido) => (
                                            <tr key={pedido.id}>
                                                <td>{pedido.id}</td>
                                                <td>{fechaCorta(pedido.fecha)}</td>
                                                <td>{pedido.cliente}</td>
                                                <td>{pedido.items.map((item) => `${item.nombre} × ${item.cantidad}`).join(", ")}</td>
                                                <td className="text-end precio">{pesos(pedido.total)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </section>
            </main>
        </>
    );
}
