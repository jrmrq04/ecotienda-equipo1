// =============================================================
// FormularioContacto.js: el formulario de la pagina /contacto
// QUE hace: 6 campos, cada uno con su label y su validacion del navegador.
// PARA QUE: la API de esta evidencia no tiene un endpoint de mensajes, asi que el
//           formulario solo confirma en pantalla: el mensaje NO se envia a ningun servidor.
// =============================================================

"use client";

import { useState } from "react";

export default function FormularioContacto() {
    // enviado: true despues de enviar el formulario, para mostrar la confirmacion
    const [enviado, setEnviado] = useState(false);

    // enviar: el navegador solo llega aqui si TODOS los campos required estan bien llenos
    function enviar(evento) {
        // preventDefault: evita que el navegador recargue la pagina
        evento.preventDefault();
        // currentTarget = el formulario; reset() deja todos los campos vacios
        evento.currentTarget.reset();
        setEnviado(true);
    }

    return (
        <section id="intro">
            <h2>Envíenos un mensaje</h2>
            {enviado && (
                <div className="alert alert-success" role="alert">
                    ¡Gracias! Recibimos su mensaje. (Es un ejemplo: todavía no se envía a ningún servidor.)
                </div>
            )}
            <form onSubmit={enviar}>
                {/* CAMPO 1: nombre. htmlFor enlaza la etiqueta con el campo que tiene ese id */}
                <div className="mb-3">
                    <label htmlFor="nombre" className="form-label">Nombre completo</label>
                    <input type="text" id="nombre" name="nombre" className="form-control" placeholder="Ej: María Pérez" required />
                </div>
                {/* CAMPO 2: correo. type="email": el navegador revisa que tenga @ y dominio */}
                <div className="mb-3">
                    <label htmlFor="correo" className="form-label">Correo electrónico</label>
                    <input type="email" id="correo" name="correo" className="form-control" placeholder="ejemplo@correo.com" required />
                </div>
                {/* CAMPO 3: telefono. pattern: solo 10 digitos (celular colombiano) */}
                <div className="mb-3">
                    <label htmlFor="telefono" className="form-label">Teléfono celular</label>
                    <input type="tel" id="telefono" name="telefono" className="form-control" placeholder="Ej. 3001234567"
                           pattern="[0-9]{10}" title="Escriba 10 dígitos, sin espacios" required />
                </div>
                {/* CAMPO 4: categoria de interes. El primer option esta vacio: obliga a elegir uno */}
                <div className="mb-3">
                    <label htmlFor="interes" className="form-label">¿Qué le interesa?</label>
                    <select id="interes" name="interes" className="form-select" defaultValue="" required>
                        <option value="" disabled>Elija una categoría</option>
                        <option value="iluminacion">Iluminación</option>
                        <option value="electrodomesticos">Electrodomésticos</option>
                        <option value="solar">Energía solar</option>
                        <option value="otro">Otro</option>
                    </select>
                </div>
                {/* CAMPO 5: mensaje. minLength: minimo de letras */}
                <div className="mb-3">
                    <label htmlFor="mensaje" className="form-label">Mensaje</label>
                    <textarea id="mensaje" name="mensaje" className="form-control" rows={4} minLength={10}
                              placeholder="Cuéntenos en qué podemos ayudarle" required />
                </div>
                {/* CAMPO 6: aceptar el tratamiento de datos */}
                <div className="form-check mb-3">
                    <input type="checkbox" id="acepto" name="acepto" className="form-check-input" required />
                    <label htmlFor="acepto" className="form-check-label">
                        Acepto que ElectroVerde use mis datos para responderme.
                    </label>
                </div>
                <button type="submit" className="btn btn-primary me-2">Enviar mensaje</button>
                <button type="reset" className="btn btn-outline-secondary">Borrar</button>
            </form>
        </section>
    );
}
