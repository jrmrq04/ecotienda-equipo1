// =============================================================
// Filtros.js: los botones para filtrar por categoria
// QUE hace: dibuja un boton por categoria y marca el elegido.
// PARA QUE: no sabe nada de la API: solo avisa cual boton se oprimio.
// =============================================================

import { CATEGORIAS } from "../lib/formato";

// categoria = la elegida ahora; onCambiar = la funcion que se llama al elegir otra
export default function Filtros({ categoria, onCambiar }) {
    return (
        <div className="filtros">
            {CATEGORIAS.map(({ valor, nombre }) => (
                <button
                    key={valor}
                    type="button"
                    // condicion ? si : no -> el boton elegido lleva la clase "activo" (el CSS lo pinta de verde)
                    className={valor === categoria ? "filtro activo" : "filtro"}
                    onClick={() => onCambiar(valor)}
                >
                    {nombre}
                </button>
            ))}
        </div>
    );
}
