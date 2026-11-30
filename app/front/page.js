// =============================================================
// app/page.js: la pagina de INICIO ( / )
// QUE hace: la portada con los datos de El Niño 2026 y los beneficios de ahorrar.
// PARA QUE: explicar por que existe la tienda. Es contenido fijo: no llama a la API.
// =============================================================

import Link from "next/link";
import Encabezado from "../components/Encabezado";

export default function Inicio() {
    return (
        <>
            <Encabezado
                titulo="ElectroVerde"
                subtitulo="Equipos que gastan menos energía, para pagar menos en tiempos de El Niño."
            />
            <main>
                {/* DATO REAL 1: el precio en la hora pico */}
                <div className="alert alert-warning" role="alert">
                    <strong>Hora pico:</strong> de 6 a 9 de la noche la energía llegó a costar
                    1.612 COP/kWh en septiembre de 2026.
                </div>

                <section id="intro">
                    <h2>¿Por qué ahorrar energía?</h2>
                    {/* DATO REAL 2: el precio de bolsa de enero a agosto de 2026 */}
                    <p>
                        En 2026 llegó un <strong>El Niño fuerte</strong>: llueve menos, bajan los embalses
                        y la energía se encarece. El precio de bolsa pasó de <strong>$797,7 COP/kWh</strong>{" "}
                        en Julio a <strong>946,6 COP/kWh</strong> en Octubre.
                    </p>
                    <p>
                        El aumento de precios se debe a la mayor generación térmica, relacionando con un uso
                        mayor de plantas de respaldo térmico ante altas temperaturas y variaciones en
                        disponibilidad hídrica; las fuentes renovables e hidráulicas aportaron el 71,2% de la
                        energía, mientras que las fuentes térmicas han cubierto el 28,8% restante.
                    </p>
                    <p>
                        Cambiar un equipo viejo por uno eficiente baja la factura todos los meses.
                        En el catálogo de ElectroVerde, cada producto dice cuánto ahorra.
                    </p>
                    <Link className="btn btn-primary" href="/front/catalogo">Ver el catálogo</Link>
                </section>

                <section>
                    <h2>Lo que gana con un equipo eficiente</h2>
                    <div className="tarjetas">
                        <article className="tarjeta">
                            <h3>Paga menos</h3>
                            <p>Un bombillo LED de 9 W alumbra igual que uno de 60 W y gasta 85 % menos.</p>
                        </article>
                        <article className="tarjeta">
                            <h3>Recupera la inversión</h3>
                            <p>Con lo que ahorra cada mes, el equipo se paga solo en pocos meses.</p>
                        </article>
                        <article className="tarjeta">
                            <h3>Cuida los embalses</h3>
                            <p>Menos demanda en la hora pico significa menos plantas térmicas encendidas.</p>
                        </article>
                    </div>
                </section>
            </main>
        </>
    );
}
