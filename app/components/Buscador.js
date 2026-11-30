// =============================================================
// Buscador.js: el campo para buscar productos
// QUE hace: muestra el texto escrito y avisa cada vez que cambia.
// PARA QUE: es un CAMPO CONTROLADO: su valor vive en el estado del padre (useState),
//           no en el campo. Asi el padre siempre sabe que se escribio.
// =============================================================

export default function Buscador({ texto, onCambiar }) {
    return (
        <div className="buscador">
            {/* htmlFor en vez de for; visually-hidden (Bootstrap): no se ve, pero los lectores de pantalla la leen */}
            <label htmlFor="buscador" className="visually-hidden">Buscar productos</label>
            {/* value = lo que se ve; onChange = ocurre con CADA letra que se escribe.
                evento.target.value = el texto que hay ahora en el campo */}
            <input
                id="buscador"
                type="search"
                className="form-control"
                placeholder="Buscar por nombre o categoría (ej: LED, solar)"
                value={texto}
                onChange={(evento) => onCambiar(evento.target.value)}
            />
        </div>
    );
}
