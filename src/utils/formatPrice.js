// Tipo de cambio de referencia del Banco de Guatemala (28/11/2026): quetzales por 1 dólar.
// DummyJSON entrega los precios en dólares. Para actualizar la tasa solo se cambia esta constante.
export const TIPO_CAMBIO_USD_GTQ = 7.65281;

// Formateador reutilizable: crear un Intl.NumberFormat es costoso, por eso se hace una sola vez.
const formateador = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Convierte un precio en dólares a quetzales y le da formato (siempre 2 decimales).
 * Recibe siempre el valor en dólares: no hay que convertirlo antes de llamar a la función.
 * @param {number} valorUsd Precio en dólares, tal como lo entrega la API.
 * @returns {string} Precio en quetzales, por ejemplo "Q7,652.81".
 * @example
 * formatPrice(1000); // "Q7,652.81"
 */
export function formatPrice(valorUsd) {
  const quetzales = (Number(valorUsd) || 0) * TIPO_CAMBIO_USD_GTQ;
  return `Q${formateador.format(quetzales)}`;
}
