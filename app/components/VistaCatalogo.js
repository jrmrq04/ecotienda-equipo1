// =============================================================
// VistaCatalogo.js: la pagina del catalogo, con filtros, buscador y carrito
// QUE hace: carga los productos de la API (useEffect + fetch), guarda en el ESTADO
//           (useState) los productos, el filtro, el texto buscado y el carrito, y
//           arma la pagina con los componentes.
// PARA QUE: es el "cerebro" de /catalogo: los componentes hijos solo dibujan y avisan.
// =============================================================

"use client";

// useState: guarda un dato que, al cambiar, vuelve a dibujar la pagina.
// useEffect: ejecuta codigo cuando la pagina aparece o cuando cambia un dato
import { useEffect, useState } from "react";
import Encabezado from "./Encabezado";
import Buscador from "./Buscador";
import Filtros from "./Filtros";
import TarjetaProducto from "./TarjetaProducto";
import Carrito from "./Carrito";
// Las funciones que llaman a la API
import { crearPedido, listarProductos } from "../lib/api";
import { nombreCategoria, normalizar, pesos } from "../lib/formato";

export default function VistaCatalogo() {
    // --- EL ESTADO: const [valor, cambiarValor] = useState(valorInicial) ---
    const [productos, setProductos] = useState([]);       // los productos que mando la API
    const [categoria, setCategoria] = useState("todas");  // el filtro elegido
    const [texto, setTexto] = useState("");               // lo escrito en el buscador
    const [carrito, setCarrito] = useState([]);           // [{ producto, cantidad }]
    const [cargando, setCargando] = useState(true);       // true mientras se espera a la API
    const [error, setError] = useState(null);             // el mensaje si la API no responde
    const [aviso, setAviso] = useState(null);             // { tipo, texto } del pedido
    const [enviando, setEnviando] = useState(false);      // true mientras se guarda el pedido

    // --- useEffect: pide los productos a la API ---
    // Se ejecuta al abrir la pagina y cada vez que cambia "categoria" (el arreglo del final)
    useEffect(() => {
        // vigente: si el usuario cambia de filtro antes de que llegue la respuesta anterior,
        // esa respuesta vieja se ignora (asi no se pisan)
        let vigente = true;

        // async/await: la funcion ESPERA la respuesta de la red sin congelar la pagina
        async function cargar() {
            setCargando(true);
            setError(null);
            // try/catch: si la API no responde, en vez de una pagina en blanco se muestra un mensaje
            try {
                const datos = await listarProductos(categoria);
                if (vigente) {
                    setProductos(datos);
                }
            } catch (falla) {
                if (vigente) {
                    setProductos([]);
                    setError(falla.message);
                }
            } finally {
                // finally: se ejecuta siempre, salga bien o mal
                if (vigente) {
                    setCargando(false);
                }
            }
        }
        cargar();

        // La funcion que se devuelve se ejecuta cuando cambia "categoria" o se cierra la pagina
        return () => {
            vigente = false;
        };
    }, [categoria]);

    // --- El buscador: se filtra aqui, con lo que ya llego de la API ---
    // Un producto se muestra si su nombre o su categoria contienen lo escrito (sin tildes ni mayusculas)
    const buscado = normalizar(texto);
    const visibles = productos.filter((producto) =>
        normalizar(`${producto.nombre} ${nombreCategoria(producto.categoria)}`).includes(buscado)
    );

    // --- Las acciones del carrito ---

    // agregar: si el producto ya esta en el carrito, le suma 1 a la cantidad; si no, lo agrega.
    // setCarrito((actual) => ...) recibe el carrito de ahora y devuelve el nuevo: NUNCA se cambia
    // el arreglo en su lugar (con push); se crea uno nuevo, para que React note el cambio
    function agregar(producto) {
        setAviso(null);
        setCarrito((actual) => {
            const existe = actual.some((item) => item.producto.id === producto.id);
            if (existe) {
                // map: crea un arreglo nuevo; { ...item, cantidad: ... } copia el item y cambia la cantidad
                return actual.map((item) =>
                    item.producto.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
                );
            }
            // [...actual, nuevo] = una copia del arreglo con un elemento mas al final
            return [...actual, { producto, cantidad: 1 }];
        });
    }

    // quitar: saca del carrito el producto con ese id (filter se queda con los que cumplen la condicion)
    function quitar(id) {
        setCarrito((actual) => actual.filter((item) => item.producto.id !== id));
    }

    // vaciar: el carrito vuelve a ser un arreglo vacio
    function vaciar() {
        setCarrito([]);
    }

    // confirmar: envia el pedido a la API (POST /pedidos). Devuelve true si se guardo
    async function confirmar(cliente) {
        setEnviando(true);
        try {
            // Solo se envia QUE productos y cuantos: el total lo calcula la API con sus precios
            const pedido = await crearPedido({
                cliente,
                items: carrito.map(({ producto, cantidad }) => ({ productoId: producto.id, cantidad }))
            });
            setCarrito([]);
            setAviso({ tipo: "exito", texto: `Pedido ${pedido.id} confirmado. Total: ${pesos(pedido.total)}.` });
            return true;
        } catch (falla) {
            // La API dijo que esta mal (400) o no respondio: se muestra el mensaje
            setAviso({ tipo: "error", texto: falla.message });
            return false;
        } finally {
            setEnviando(false);
        }
    }

    return (
        <>
            <Encabezado
                titulo="ElectroVerde · Catálogo"
                subtitulo="Cada producto dice cuánto le ahorra al mes, con una tarifa de 950 COP/kWh."
            />
            <main>
                {/* Los mensajes: && = "si lo de la izquierda existe, dibuja lo de la derecha" */}
                {error && <div className="alert alert-danger" role="alert">{error}</div>}
                {aviso && (
                    <div className={`alert ${aviso.tipo === "exito" ? "alert-success" : "alert-danger"}`} role="alert">
                        {aviso.texto}
                    </div>
                )}

                <Buscador texto={texto} onCambiar={setTexto} />
                <Filtros categoria={categoria} onCambiar={setCategoria} />

                <div className="catalogo">
                    <div className="tarjetas">
                        {cargando && <p className="sin-resultados">Cargando productos...</p>}
                        {!cargando && !error && visibles.length === 0 && (
                            <p className="sin-resultados">No hay productos que coincidan con la búsqueda.</p>
                        )}
                        {/* El catalogo se genera con map: una TarjetaProducto por cada producto visible */}
                        {visibles.map((producto) => (
                            <TarjetaProducto key={producto.id} producto={producto} onAgregar={agregar} />
                        ))}
                    </div>
                    <Carrito
                        items={carrito}
                        enviando={enviando}
                        onQuitar={quitar}
                        onVaciar={vaciar}
                        onConfirmar={confirmar}
                    />
                </div>
            </main>
        </>
    );
}
