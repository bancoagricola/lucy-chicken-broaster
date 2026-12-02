/**
 * CATÁLOGO DE SALSAS — LUCY CHICKEN BROASTER
 * Exactamente 7 opciones disponibles.
 * Sin costo adicional ($0 COP).
 */

export const SAUCES_CATALOG = [
  {
    id: 'ajo',
    name: 'Ajo',
    description: 'Cremosa y con el toque exacto de ajo artesanal.',
    emoji: '🧄',
    isNone: false
  },
  {
    id: 'de-la-casa',
    name: 'De la casa',
    description: 'La receta secreta especial de LUCY Broaster.',
    emoji: '⭐',
    isNone: false
  },
  {
    id: 'tomate',
    name: 'Tomate',
    description: 'Clásica salsa de tomate dulce y fresca.',
    emoji: '🍅',
    isNone: false
  },
  {
    id: 'rosada',
    name: 'Rosada',
    description: 'Suave, tradicional y perfecta para el broaster.',
    emoji: '🥣',
    isNone: false
  },
  {
    id: 'miel',
    name: 'Miel',
    description: 'Miel pura dorada para un toque dulce y crujiente.',
    emoji: '🍯',
    isNone: false
  },
  {
    id: 'miel-picante',
    name: 'Miel picante',
    description: 'Contraste irresistible de dulce natural y picor.',
    emoji: '🌶️',
    isNone: false
  },
  {
    id: 'sin-salsa',
    name: 'Sin salsa',
    description: 'Prefiero disfrutar solo el crujiente original.',
    emoji: '🚫',
    isNone: true
  }
];

export const MAX_SAUCES_PER_UNIT = 2;

export const SAUCES_MAP = SAUCES_CATALOG.reduce((acc, sauce) => {
  acc[sauce.id] = sauce;
  return acc;
}, {});

export function getSauceById(sauceId) {
  return SAUCES_MAP[sauceId] || null;
}
