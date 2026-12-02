/**
 * UTILIDADES DE MONEDA — PESOS COLOMBIANOS (COP)
 * Manejo de números enteros, sin decimales y con separador de miles '.'
 */

/**
 * Formatea un valor numérico a moneda colombiana estándar.
 * @param {number} value
 * @param {boolean} includeCode - Si incluye 'COP' al final
 * @returns {string} Ej: '$43.000' o '$43.000 COP'
 */
export function formatCOP(value, includeCode = false) {
  if (typeof value !== 'number' || isNaN(value)) {
    return '$0';
  }
  
  // En Colombia el separador de miles estándar es el punto (.)
  const formatted = Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return includeCode ? `$${formatted} COP` : `$${formatted}`;
}
