/**
 * GENERADOR DE MENSAJE Y ENLACE DE WHATSAPP BUSINESS — LUCY CHICKEN BROASTER
 * Cumple con los formatos exactos descritos en las secciones 13 y 14.
 */

import { RESTAURANT_CONFIG } from '../config/restaurant.js';
import { formatCOP } from './currency.js';
import { getVariantById } from '../data/products.js';
import { getSauceById } from '../data/sauces.js';

/**
 * Genera un código local de referencia amigable (ej: #LUCY-7492)
 * Se almacena en la sesión del pedido para facilitar la identificación en el chat de WhatsApp.
 */
export function generateLocalOrderRef() {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `LUCY-${randomNum}`;
}

/**
 * Formatea la lista de salsas para una unidad específica
 * @param {string[]} sauceIds
 * @returns {string} Ej: "Ajo y Miel" o "De la casa" o "Sin salsa"
 */
function formatUnitSauces(sauceIds) {
  if (!sauceIds || sauceIds.length === 0) {
    return 'Sin selección';
  }
  if (sauceIds.includes('sin-salsa')) {
    return 'Sin salsa';
  }
  const names = sauceIds.map(id => {
    const s = getSauceById(id);
    return s ? s.name : id;
  });
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} y ${names[1]}`;
  return names.join(', ');
}

/**
 * Construye el texto completo del pedido formateado para WhatsApp
 */
export function buildWhatsAppMessage(orderData) {
  const {
    orderRef,
    items, // [{ variantId, quantity, unitSauces: [ [sauce1, sauce2], ... ] }]
    deliveryType, // 'pickup' | 'delivery'
    customerInfo, // { name, phone, addressMode, writtenAddress, paymentMethod }
    subtotal
  } = orderData;

  const lines = [];

  // Encabezado comercial
  lines.push('🍗 *NUEVO PEDIDO — LUCY CHICKEN BROASTER*');
  if (orderRef) {
    lines.push(`🔖 Ref: #${orderRef}`);
  }
  lines.push('');

  // Detalle del pedido
  lines.push('🛒 *MI PEDIDO*');
  
  items.forEach(item => {
    const variant = getVariantById(item.variantId);
    if (!variant) return;

    const itemTotal = variant.price * item.quantity;
    lines.push(`${item.quantity}x ${variant.name} — ${formatCOP(itemTotal)}`);

    // Detallar salsas de cada unidad
    if (item.quantity === 1) {
      const saucesText = formatUnitSauces(item.unitSauces?.[0]);
      lines.push(`  • Salsas: ${saucesText}`);
    } else {
      item.unitSauces?.forEach((unitSauces, idx) => {
        const saucesText = formatUnitSauces(unitSauces);
        lines.push(`  • Unidad ${idx + 1}: ${saucesText}`);
      });
    }
  });

  lines.push('');

  // Subtotal / Total de productos
  if (deliveryType === 'delivery') {
    lines.push(`💰 *SUBTOTAL DE PRODUCTOS: ${formatCOP(subtotal, true)}*`);
    lines.push('');
    lines.push('🛵 *TIPO DE ENTREGA*');
    lines.push('Por domiciliario.');
    lines.push('');
    lines.push('👤 *DATOS DEL CLIENTE*');
    lines.push(`Nombre: ${customerInfo.name || 'No especificado'}`);
    lines.push(`Teléfono: ${customerInfo.phone || 'No especificado'}`);
    lines.push('');
    lines.push('📍 *DIRECCIÓN*');
    if (customerInfo.addressMode === 'written' && customerInfo.writtenAddress) {
      lines.push(customerInfo.writtenAddress.trim());
    } else {
      lines.push('El cliente enviará su dirección por WhatsApp.');
    }
    lines.push('');
    lines.push('💳 *MÉTODO DE PAGO*');
    const paymentLabel = customerInfo.paymentMethod === 'nequi' 
      ? 'Nequi (se coordinará por WhatsApp)' 
      : 'Efectivo';
    lines.push(paymentLabel);
    lines.push('');
    lines.push('🚚 *COSTO DEL DOMICILIO*');
    lines.push('Pendiente por confirmar.');
  } else {
    // Pedido para recoger
    lines.push(`💰 *TOTAL DE PRODUCTOS: ${formatCOP(subtotal, true)}*`);
    lines.push('');
    lines.push('🏬 *TIPO DE ENTREGA*');
    lines.push('Lo recogeré en el restaurante.');
    if (RESTAURANT_CONFIG.physicalAddress) {
      lines.push(`Sede: ${RESTAURANT_CONFIG.physicalAddress}`);
    }
  }

  lines.push('');
  lines.push('¡Gracias! Quedo pendiente de la confirmación de mi pedido.');

  return lines.join('\n');
}

/**
 * Genera el enlace wa.me oficial codificado para WhatsApp Business
 */
export function generateWhatsAppLink(orderData) {
  const rawMessage = buildWhatsAppMessage(orderData);
  const encodedText = encodeURIComponent(rawMessage);
  
  // Limpiar el número de teléfono eliminando caracteres no numéricos
  const cleanPhone = (RESTAURANT_CONFIG.whatsappNumber || '').replace(/\D/g, '');

  return {
    url: `https://wa.me/${cleanPhone}?text=${encodedText}`,
    rawMessage,
    cleanPhone
  };
}
