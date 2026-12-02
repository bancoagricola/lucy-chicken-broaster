/**
 * LUCY CHICKEN BROASTER — Configuración Centralizada
 * 
 * Modifica estos valores para personalizar los datos comerciales del restaurante.
 * No es necesario alterar el resto del código para cambiar números, direcciones o estado del servicio.
 */

export const RESTAURANT_CONFIG = {
  // Información de Marca
  brandName: 'LUCY Chicken Broaster',
  shortName: 'LUCY',
  slogan: 'El auténtico sabor del pollo broaster',
  logoPath: 'public/images/brand/lucy-logo.png',
  
  // WhatsApp oficial del restaurante (formato internacional sin signos: 57 + 10 dígitos)
  // EJEMPLO: '573101234567'. Si dejas un número de ejemplo, la app advertirá al administrador.
  whatsappNumber: '573001234567',
  
  // Dirección física del restaurante (para la opción 'Lo recogeré')
  // Déjala vacía ('') si aún no deseas mostrar una dirección pública fija.
  physicalAddress: '', // Ejemplo: 'Carrera 15 # 45-20, Bogotá'
  
  // Datos de Nequi para recepción de pagos (se informa al cliente al elegir este método)
  // Déjalo vacío ('') si no está configurado aún.
  nequiNumber: '', // Ejemplo: '300 123 4567'
  nequiAccountName: 'LUCY Chicken Broaster',

  // Horario de atención al público
  businessHours: 'Lunes a Domingo: 11:30 a.m. - 9:30 p.m.',
  
  // Configuración del servicio a domicilio
  delivery: {
    enabled: true,
    // Actualmente la tarifa no está definida; se confirma manualmente por WhatsApp.
    baseFee: null, // null indica que el costo está "Pendiente por confirmar"
    confirmationMessage: 'El costo del domicilio, si corresponde, será confirmado por WhatsApp.'
  },

  // Enlace web público del menú (para compartir en respuestas rápidas de WhatsApp)
  menuUrl: 'https://lucy-broaster.vercel.app',

  // Moneda e idioma
  currency: 'COP',
  locale: 'es-CO',

  // Identidad Visual de LUCY (Colores del Sistema)
  theme: {
    primaryRed: '#B51226',
    darkRed: '#910D1E',
    primaryOrange: '#F28C00',
    softOrange: '#FFAD32',
    creamBg: '#FFF4E8',
    warmWhite: '#FFFDF9',
    darkBrown: '#321B12',
    warmGray: '#786B64'
  }
};
