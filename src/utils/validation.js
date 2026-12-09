/**
 * UTILIDADES DE VALIDACIÓN PARA FORMULARIOS Y PEDIDOS
 */

/**
 * Normaliza y valida un número de celular colombiano.
 * Acepta formatos como:
 * - 3101234567
 * - 310 123 4567
 * - +57 310 123 4567
 * - (310) 123-4567
 * Retorna { isValid: boolean, normalized: string, error?: string }
 */
export function validateColombianPhone(phoneRaw) {
  if (!phoneRaw || typeof phoneRaw !== 'string') {
    return { isValid: false, normalized: '', error: 'El número de celular es obligatorio.' };
  }

  // Quitar espacios, paréntesis, guiones y signos más
  let cleaned = phoneRaw.replace(/[\s\-\(\)\+]/g, '');

  // Si empieza por 57 y tiene 12 dígitos (57 + 3XXXXXXXXX), remover el 57
  if (cleaned.startsWith('57') && cleaned.length === 12) {
    cleaned = cleaned.substring(2);
  }

  // Un número móvil en Colombia tiene 10 dígitos y empieza por 3 (300 a 359)
  const colMobileRegex = /^3\d{9}$/;

  if (!colMobileRegex.test(cleaned)) {
    return {
      isValid: false,
      normalized: cleaned,
      error: 'Ingresa un número celular colombiano válido de 10 dígitos (ej: 310 123 4567).'
    };
  }

  return {
    isValid: true,
    normalized: cleaned,
    formatted: `${cleaned.substring(0, 3)} ${cleaned.substring(3, 6)} ${cleaned.substring(6)}`
  };
}

/**
 * Valida el nombre del cliente
 */
export function validateCustomerName(name) {
  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return { isValid: false, error: 'Por favor escribe tu nombre.' };
  }
  if (name.trim().length < 2) {
    return { isValid: false, error: 'El nombre debe tener al menos 2 caracteres.' };
  }
  return { isValid: true, error: null };
}

/**
 * Valida la dirección según el modo seleccionado
 */
export function validateAddress(mode, writtenAddress) {
  if (mode === 'whatsapp') {
    return { isValid: true, error: null };
  }
  
  if (mode === 'written') {
    if (!writtenAddress || writtenAddress.trim().length === 0) {
      return { isValid: false, error: 'Por favor escribe tu dirección de entrega y referencias.' };
    }
    if (writtenAddress.trim().length < 5) {
      return { isValid: false, error: 'Por favor escribe una dirección completa que facilite la entrega.' };
    }
    return { isValid: true, error: null };
  }

  return { isValid: false, error: 'Selecciona cómo deseas compartir tu dirección.' };
}

/**
 * Valida el método de pago
 */
export function validatePaymentMethod(method) {
  if (method === 'nequi' || method === 'efectivo') {
    return { isValid: true, error: null };
  }
  return { isValid: false, error: 'Por favor selecciona un método de pago (Nequi o Efectivo).' };
}
