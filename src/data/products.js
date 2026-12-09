/**
 * CATÁLOGO CENTRALIZADO DE PRODUCTOS — LUCY CHICKEN BROASTER
 * Exactamente 6 tarjetas principales con 8 variantes de compra.
 * Precios numéricos enteros en Pesos Colombianos (COP).
 */

export const PRODUCTS_CATALOG = [
  {
    cardId: 'card-par-alas',
    name: 'Par de alas',
    category: 'Presas individuales',
    description: 'Dos deliciosas alas doradas y crocantes con la receta tradicional broaster.',
    hasMultipleVariants: false,
    variants: [
      {
        id: 'par-alas',
        name: 'Par de alas',
        presentation: '1 par (2 piezas)',
        price: 7500,
        image: 'public/images/products/par-alas.jpg',
        svgImage: 'public/images/products/par-alas.svg',
        available: true,
        badge: 'Crocantes'
      }
    ]
  },
  {
    cardId: 'card-colombina',
    name: 'Colombina',
    category: 'Presas individuales',
    description: 'Colombina de pollo jugosa por dentro y extra crujiente por fuera.',
    hasMultipleVariants: false,
    variants: [
      {
        id: 'colombina',
        name: 'Colombina',
        presentation: '1 pieza jugosa',
        price: 6000,
        image: 'public/images/products/colombina.jpg',
        svgImage: 'public/images/products/colombina.svg',
        available: true,
        badge: 'Favorito'
      }
    ]
  },
  {
    cardId: 'card-cuadro',
    name: 'Cuadro',
    category: 'Presas individuales',
    description: 'Corte tradicional de cuadro broaster, sazonado a la perfección.',
    hasMultipleVariants: false,
    variants: [
      {
        id: 'cuadro',
        name: 'Cuadro',
        presentation: '1 presa cuadro',
        price: 7000,
        image: 'public/images/products/cuadro.jpg',
        svgImage: 'public/images/products/cuadro.svg',
        available: true,
        badge: 'Sabor único'
      }
    ]
  },
  {
    cardId: 'card-pierna-pernil',
    name: 'Pierna pernil',
    category: 'Presas grandes',
    description: 'Generosa presa de pierna pernil completa, tierna y con el dorado perfecto.',
    hasMultipleVariants: false,
    variants: [
      {
        id: 'pierna-pernil',
        name: 'Pierna pernil',
        presentation: '1 pierna pernil entera',
        price: 13000,
        image: 'public/images/products/pierna-pernil.jpg',
        svgImage: 'public/images/products/pierna-pernil.svg',
        available: true,
        badge: 'Bien servido'
      }
    ]
  },
  {
    cardId: 'card-pechuga',
    name: 'Pechuga',
    category: 'Pechuga broaster',
    description: 'Carne blanca y magra con el crujiente inconfundible de LUCY. Elige tu presentación:',
    hasMultipleVariants: true,
    variants: [
      {
        id: 'media-pechuga',
        name: 'Media pechuga',
        presentation: 'Media pechuga',
        price: 7500,
        image: 'public/images/products/pechuga.jpg',
        svgImage: 'public/images/products/media-pechuga.svg',
        available: true,
        badge: 'Media'
      },
      {
        id: 'pechuga-completa',
        name: 'Pechuga completa',
        presentation: 'Pechuga completa',
        price: 15000,
        image: 'public/images/products/pechuga.jpg',
        svgImage: 'public/images/products/pechuga-completa.svg',
        available: true,
        badge: 'Completa'
      }
    ]
  },
  {
    cardId: 'card-pollo',
    name: 'Pollo',
    category: 'Para compartir',
    description: 'El clásico pollo broaster para disfrutar en familia o amigos. Elige tu tamaño:',
    hasMultipleVariants: true,
    variants: [
      {
        id: 'medio-pollo',
        name: 'Medio pollo',
        presentation: 'Medio pollo (4 presas)',
        price: 22000,
        image: 'public/images/products/pollo.jpg',
        svgImage: 'public/images/products/medio-pollo.svg',
        available: true,
        badge: 'Medio'
      },
      {
        id: 'pollo-entero',
        name: 'Pollo entero',
        presentation: 'Pollo entero (8 presas)',
        price: 43000,
        image: 'public/images/products/pollo.jpg',
        svgImage: 'public/images/products/pollo-entero.svg',
        available: true,
        badge: 'Entero 🔥'
      }
    ]
  }
];

/**
 * Mapa rápido de variantes por su ID único para lookup instantáneo O(1).
 */
export const VARIANTS_MAP = PRODUCTS_CATALOG.reduce((acc, card) => {
  card.variants.forEach(variant => {
    acc[variant.id] = {
      ...variant,
      parentCardId: card.cardId,
      parentCardName: card.name
    };
  });
  return acc;
}, {});

/**
 * Obtener variante por id
 */
export function getVariantById(variantId) {
  return VARIANTS_MAP[variantId] || null;
}
