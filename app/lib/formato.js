// =============================================================
// formato.js: funciones pequenas para escribir los datos en la pagina
// QUE hace: da formato de pesos, nombres de categoria y busqueda sin tildes.
// PARA QUE: que los componentes no repitan este codigo. No llama a la API.
// =============================================================

// Las categorias que muestran los filtros. valor = lo que entiende la API;
// nombre = lo que se ve en la pagina
export const CATEGORIAS = [
    { valor: "todas", nombre: "Todas" },
    { valor: "iluminacion", nombre: "Iluminación" },
    { valor: "electrodomesticos", nombre: "Electrodomésticos" },
    { valor: "solar", nombre: "Energía solar" }
];

// pesos: escribe un numero como plata colombiana.
// Ejemplos: pesos(8900) -> "$8.900"   pesos(7267.5) -> "$7.268"   pesos(2400000) -> "$2.400.000"
export function pesos(valor) {
    // Math.round = sin decimales; toString = a texto;
    // replace = un punto antes de cada grupo de 3 cifras contado desde el final.
    // Se hace a mano (y no con toLocaleString) para que salga igual en cualquier navegador
    const entero = Math.round(valor).toString();
    return "$" + entero.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// nombreCategoria: "iluminacion" -> "Iluminación"
export function nombreCategoria(categoria) {
    // find: busca en la lista el primer elemento que cumple la condicion
    const encontrada = CATEGORIAS.find((c) => c.valor === categoria);
    // ?. y ?? : si no la encuentra, devuelve el mismo texto
    return encontrada?.nombre ?? categoria;
}

// normalizar: minusculas y sin tildes, para que el buscador encuentre
// "iluminacion" aunque se escriba "Iluminación". normalizar("Regleta Automática") -> "regleta automatica"
export function normalizar(texto) {
    // normalize("NFD") separa cada letra de su tilde; el replace borra las tildes sueltas
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// fechaCorta: "2026-11-24T15:30:00.000Z" -> "24/11/26, 10:30 a. m." (hora del computador)
export function fechaCorta(iso) {
    return new Date(iso).toLocaleString("es-CO", { dateStyle: "short", timeStyle: "short" });
}
