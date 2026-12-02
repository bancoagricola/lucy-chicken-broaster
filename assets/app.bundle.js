/**
 * LUCY CHICKEN BROASTER — BUNDLE STANDALONE
 * Compatible 100% con file:/// (sin bloqueos CORS ni requisitos de servidor)
 * Funciona nativamente en Brave, Chrome, Edge, Safari y navegadores móviles.
 */

(function () {
  'use strict';

  // --- 1. CONFIGURACIÓN CENTRALIZADA ---
  const RESTAURANT_CONFIG = {
    brandName: 'LUCY Chicken Broaster',
    shortName: 'LUCY',
    slogan: 'El auténtico sabor del pollo broaster',
    logoPath: 'public/images/brand/lucy-logo.png',
    whatsappNumber: '573001234567',
    physicalAddress: '',
    nequiNumber: '',
    nequiAccountName: 'LUCY Chicken Broaster',
    businessHours: 'Lunes a Domingo: 11:30 a.m. - 9:30 p.m.',
    delivery: {
      enabled: true,
      baseFee: null,
      confirmationMessage: 'El costo del domicilio, si corresponde, será confirmado por WhatsApp.'
    },
    menuUrl: 'https://lucy-broaster.vercel.app',
    currency: 'COP',
    locale: 'es-CO',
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

  // --- 2. CATÁLOGO DE PRODUCTOS (6 tarjetas / 8 variantes) ---
  const PRODUCTS_CATALOG = [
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

  const VARIANTS_MAP = PRODUCTS_CATALOG.reduce((acc, card) => {
    card.variants.forEach(variant => {
      acc[variant.id] = {
        ...variant,
        parentCardId: card.cardId,
        parentCardName: card.name
      };
    });
    return acc;
  }, {});

  function getVariantById(variantId) {
    return VARIANTS_MAP[variantId] || null;
  }

  // --- 3. CATÁLOGO DE SALSAS (7 opciones) ---
  const SAUCES_CATALOG = [
    { id: 'ajo', name: 'Ajo', description: 'Cremosa y con el toque exacto de ajo artesanal.', emoji: '🧄', isNone: false },
    { id: 'de-la-casa', name: 'De la casa', description: 'La receta secreta especial de LUCY Broaster.', emoji: '⭐', isNone: false },
    { id: 'tomate', name: 'Tomate', description: 'Clásica salsa de tomate dulce y fresca.', emoji: '🍅', isNone: false },
    { id: 'rosada', name: 'Rosada', description: 'Suave, tradicional y perfecta para el broaster.', emoji: '🥣', isNone: false },
    { id: 'miel', name: 'Miel', description: 'Miel pura dorada para un toque dulce y crujiente.', emoji: '🍯', isNone: false },
    { id: 'miel-picante', name: 'Miel picante', description: 'Contraste irresistible de dulce natural y picor.', emoji: '🌶️', isNone: false },
    { id: 'sin-salsa', name: 'Sin salsa', description: 'Prefiero disfrutar solo el crujiente original.', emoji: '🚫', isNone: true }
  ];

  const MAX_SAUCES_PER_UNIT = 2;
  const SAUCES_MAP = SAUCES_CATALOG.reduce((acc, sauce) => {
    acc[sauce.id] = sauce;
    return acc;
  }, {});

  function getSauceById(sauceId) {
    return SAUCES_MAP[sauceId] || null;
  }

  // --- 4. UTILIDADES DE MONEDA (COP) ---
  function formatCOP(value, includeCode = false) {
    if (typeof value !== 'number' || isNaN(value)) return '$0';
    const formatted = Math.round(value).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return includeCode ? `$${formatted} COP` : `$${formatted}`;
  }

  // --- 5. VALIDACIONES ---
  function validateColombianPhone(phoneRaw) {
    if (!phoneRaw || typeof phoneRaw !== 'string') {
      return { isValid: false, normalized: '', error: 'El número de celular es obligatorio.' };
    }
    let cleaned = phoneRaw.replace(/[\s\-\(\)\+]/g, '');
    if (cleaned.startsWith('57') && cleaned.length === 12) {
      cleaned = cleaned.substring(2);
    }
    const colMobileRegex = /^3\d{9}$/;
    if (!colMobileRegex.test(cleaned)) {
      return {
        isValid: false,
        normalized: cleaned,
        error: 'Ingresa un celular colombiano de 10 dígitos (ej: 310 123 4567).'
      };
    }
    return {
      isValid: true,
      normalized: cleaned,
      formatted: `${cleaned.substring(0, 3)} ${cleaned.substring(3, 6)} ${cleaned.substring(6)}`
    };
  }

  function validateCustomerName(name) {
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return { isValid: false, error: 'Por favor escribe tu nombre.' };
    }
    if (name.trim().length < 2) {
      return { isValid: false, error: 'El nombre debe tener al menos 2 caracteres.' };
    }
    return { isValid: true, error: null };
  }

  function validateAddress(mode, writtenAddress) {
    if (mode === 'whatsapp') return { isValid: true, error: null };
    if (mode === 'written') {
      if (!writtenAddress || writtenAddress.trim().length === 0) {
        return { isValid: false, error: 'Por favor escribe tu dirección de entrega y referencias.' };
      }
      if (writtenAddress.trim().length < 5) {
        return { isValid: false, error: 'Por favor escribe una dirección completa.' };
      }
      return { isValid: true, error: null };
    }
    return { isValid: false, error: 'Selecciona cómo deseas compartir tu dirección.' };
  }

  function validatePaymentMethod(method) {
    if (method === 'nequi' || method === 'efectivo') return { isValid: true, error: null };
    return { isValid: false, error: 'Selecciona un método de pago (Nequi o Efectivo).' };
  }

  // --- 6. GENERADOR DE WHATSAPP ---
  function generateLocalOrderRef() {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    return `LUCY-${randomNum}`;
  }

  function formatUnitSauces(sauceIds) {
    if (!sauceIds || sauceIds.length === 0) return 'Sin selección';
    if (sauceIds.includes('sin-salsa')) return 'Sin salsa';
    const names = sauceIds.map(id => {
      const s = getSauceById(id);
      return s ? s.name : id;
    });
    if (names.length === 1) return names[0];
    if (names.length === 2) return `${names[0]} y ${names[1]}`;
    return names.join(', ');
  }

  function buildWhatsAppMessage(orderData) {
    const { orderRef, items, deliveryType, customerInfo, subtotal } = orderData;
    const lines = [];

    lines.push('🍗 *NUEVO PEDIDO — LUCY CHICKEN BROASTER*');
    if (orderRef) lines.push(`🔖 Ref: #${orderRef}`);
    lines.push('');

    lines.push('🛒 *MI PEDIDO*');
    items.forEach(item => {
      const variant = getVariantById(item.variantId);
      if (!variant) return;
      const itemTotal = variant.price * item.quantity;
      lines.push(`${item.quantity}x ${variant.name} — ${formatCOP(itemTotal)}`);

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
      lines.push(customerInfo.paymentMethod === 'nequi' ? 'Nequi (se coordinará por WhatsApp)' : 'Efectivo');
      lines.push('');
      lines.push('🚚 *COSTO DEL DOMICILIO*');
      lines.push('Pendiente por confirmar.');
    } else {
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

  function generateWhatsAppLink(orderData) {
    const rawMessage = buildWhatsAppMessage(orderData);
    const encodedText = encodeURIComponent(rawMessage);
    const cleanPhone = (RESTAURANT_CONFIG.whatsappNumber || '').replace(/\D/g, '');
    return {
      url: `https://wa.me/${cleanPhone}?text=${encodedText}`,
      rawMessage,
      cleanPhone
    };
  }

  // --- 7. ESTADO REACTIVO DEL CARRITO ---
  const STORAGE_KEY = 'lucy_broaster_cart_v1';

  class CartStore {
    constructor() {
      this.subscribers = new Set();
      this.state = this.loadInitialState();
    }

    loadInitialState() {
      let savedItems = [];
      try {
        const serialized = localStorage.getItem(STORAGE_KEY);
        if (serialized) {
          const parsed = JSON.parse(serialized);
          if (Array.isArray(parsed)) {
            savedItems = parsed.filter(item => VARIANTS_MAP[item.variantId] && item.quantity > 0);
          }
        }
      } catch (e) {
        console.warn('Error localStorage:', e);
      }

      return {
        currentStage: 1,
        items: savedItems,
        isCartDrawerOpen: false,
        deliveryType: 'delivery',
        customerInfo: {
          name: '',
          phone: '',
          addressMode: 'written',
          writtenAddress: '',
          paymentMethod: 'nequi'
        },
        orderRef: generateLocalOrderRef(),
        isReviewModalOpen: false,
        sauceErrors: {}
      };
    }

    subscribe(callback) {
      this.subscribers.add(callback);
      callback(this.getState());
      return () => this.subscribers.delete(callback);
    }

    notify() {
      const currentState = this.getState();
      this.subscribers.forEach(cb => {
        try { cb(currentState); } catch (err) { console.error(err); }
      });
      this.persist();
    }

    persist() {
      try {
        const dataToSave = this.state.items.map(i => ({
          variantId: i.variantId,
          quantity: i.quantity,
          unitSauces: i.unitSauces
        }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
      } catch (e) {}
    }

    getState() {
      const totalUnits = this.state.items.reduce((sum, item) => sum + item.quantity, 0);
      const subtotal = this.state.items.reduce((sum, item) => {
        const variant = getVariantById(item.variantId);
        return sum + (variant ? variant.price * item.quantity : 0);
      }, 0);

      return {
        ...this.state,
        totalUnits,
        subtotal,
        hasItems: this.state.items.length > 0
      };
    }

    getVariantQuantity(variantId) {
      const found = this.state.items.find(i => i.variantId === variantId);
      return found ? found.quantity : 0;
    }

    setVariantQuantity(variantId, nextQty) {
      const variant = getVariantById(variantId);
      if (!variant) return;

      const safeQty = Math.max(0, Math.floor(nextQty || 0));
      const existingIndex = this.state.items.findIndex(i => i.variantId === variantId);

      if (safeQty === 0) {
        if (existingIndex !== -1) {
          this.state.items.splice(existingIndex, 1);
        }
      } else {
        if (existingIndex !== -1) {
          const item = this.state.items[existingIndex];
          const oldQty = item.quantity;
          item.quantity = safeQty;

          if (safeQty > oldQty) {
            for (let i = oldQty; i < safeQty; i++) item.unitSauces.push([]);
          } else if (safeQty < oldQty) {
            item.unitSauces = item.unitSauces.slice(0, safeQty);
          }
        } else {
          const unitSauces = [];
          for (let i = 0; i < safeQty; i++) unitSauces.push([]);
          this.state.items.push({ variantId, quantity: safeQty, unitSauces });
        }
      }

      this.notify();
    }

    incrementItem(variantId) {
      const current = this.getVariantQuantity(variantId);
      this.setVariantQuantity(variantId, current + 1);
    }

    decrementItem(variantId) {
      const current = this.getVariantQuantity(variantId);
      if (current > 0) this.setVariantQuantity(variantId, current - 1);
    }

    goToStage(stageNumber) {
      if (stageNumber < 1 || stageNumber > 3) return;
      if (stageNumber > 1 && this.state.items.length === 0) return;

      if (stageNumber === 3) {
        const validation = this.validateSauceSelections();
        if (!validation.isValid) {
          this.state.sauceErrors = validation.errors;
          this.notify();
          return false;
        }
        this.state.sauceErrors = {};
      }

      this.state.currentStage = stageNumber;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.notify();
      return true;
    }

    toggleSauceForUnit(variantId, unitIndex, sauceId) {
      const item = this.state.items.find(i => i.variantId === variantId);
      if (!item || !item.unitSauces[unitIndex]) return;

      const currentSauces = [...item.unitSauces[unitIndex]];
      const isSinSalsa = sauceId === 'sin-salsa';

      if (isSinSalsa) {
        if (currentSauces.includes('sin-salsa')) {
          item.unitSauces[unitIndex] = [];
        } else {
          item.unitSauces[unitIndex] = ['sin-salsa'];
        }
      } else {
        let updated = currentSauces.filter(s => s !== 'sin-salsa');
        if (updated.includes(sauceId)) {
          updated = updated.filter(s => s !== sauceId);
        } else {
          if (updated.length >= MAX_SAUCES_PER_UNIT) {
            window.dispatchEvent(new CustomEvent('lucy-sauce-limit-reached', {
              detail: { variantId, unitIndex, max: MAX_SAUCES_PER_UNIT }
            }));
            return;
          }
          updated.push(sauceId);
        }
        item.unitSauces[unitIndex] = updated;
      }

      const errorKey = `${variantId}-${unitIndex}`;
      if (this.state.sauceErrors[errorKey]) delete this.state.sauceErrors[errorKey];

      this.notify();
    }

    applySaucesToAllUnits(variantId, sourceUnitIndex) {
      const item = this.state.items.find(i => i.variantId === variantId);
      if (!item || !item.unitSauces[sourceUnitIndex]) return;

      const sourceSauces = [...item.unitSauces[sourceUnitIndex]];
      item.unitSauces = item.unitSauces.map(() => [...sourceSauces]);

      Object.keys(this.state.sauceErrors).forEach(key => {
        if (key.startsWith(`${variantId}-`)) delete this.state.sauceErrors[key];
      });

      this.notify();
    }

    validateSauceSelections() {
      const errors = {};
      let isValid = true;
      this.state.items.forEach(item => {
        item.unitSauces.forEach((sauces, idx) => {
          if (!sauces || sauces.length === 0) {
            errors[`${item.variantId}-${idx}`] = 'Elige al menos una salsa o marca "Sin salsa"';
            isValid = false;
          }
        });
      });
      return { isValid, errors };
    }

    setDeliveryType(type) {
      this.state.deliveryType = type;
      this.notify();
    }

    updateCustomerInfo(fields) {
      this.state.customerInfo = { ...this.state.customerInfo, ...fields };
      this.notify();
    }

    validateDeliveryForm() {
      if (this.state.deliveryType === 'pickup') return { isValid: true, errors: {} };

      const errors = {};
      const nameVal = validateCustomerName(this.state.customerInfo.name);
      if (!nameVal.isValid) errors.name = nameVal.error;

      const phoneVal = validateColombianPhone(this.state.customerInfo.phone);
      if (!phoneVal.isValid) errors.phone = phoneVal.error;

      const addrVal = validateAddress(this.state.customerInfo.addressMode, this.state.customerInfo.writtenAddress);
      if (!addrVal.isValid) errors.writtenAddress = addrVal.error;

      const payVal = validatePaymentMethod(this.state.customerInfo.paymentMethod);
      if (!payVal.isValid) errors.paymentMethod = payVal.error;

      return { isValid: Object.keys(errors).length === 0, errors };
    }

    setCartDrawerOpen(isOpen) {
      this.state.isCartDrawerOpen = isOpen;
      this.notify();
    }

    setReviewModalOpen(isOpen) {
      this.state.isReviewModalOpen = isOpen;
      this.notify();
    }

    getOrderData() {
      const currentState = this.getState();
      const phoneVal = validateColombianPhone(this.state.customerInfo.phone);
      return {
        orderRef: this.state.orderRef,
        items: this.state.items,
        deliveryType: this.state.deliveryType,
        customerInfo: {
          ...this.state.customerInfo,
          phoneFormatted: phoneVal.isValid ? phoneVal.formatted : this.state.customerInfo.phone
        },
        subtotal: currentState.subtotal,
        totalUnits: currentState.totalUnits
      };
    }
  }

  const cartStore = new CartStore();

  // --- 8. ICONOS SVG ---
  const Icons = {
    ShoppingBag: (cls = "w-6 h-6") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
    Plus: (cls = "w-5 h-5") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
    Minus: (cls = "w-5 h-5") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/></svg>`,
    Trash: (cls = "w-4 h-4") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>`,
    ChevronRight: (cls = "w-5 h-5") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
    ChevronLeft: (cls = "w-5 h-5") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    Check: (cls = "w-4 h-4") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    X: (cls = "w-5 h-5") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    Store: (cls = "w-7 h-7") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2"/><path d="M18 7a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2"/><path d="M14 7a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2"/><path d="M10 7a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2"/><path d="M6 7a2 2 0 0 1-2 2v0a2 2 0 0 1-2-2"/></svg>`,
    Bike: (cls = "w-7 h-7") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>`,
    MapPin: (cls = "w-5 h-5") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    User: (cls = "w-5 h-5") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    CreditCard: (cls = "w-5 h-5") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>`,
    Copy: (cls = "w-4 h-4") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    WhatsApp: (cls = "w-5 h-5") => `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.711 1.456h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`
  };

  // --- 9. RENDERIZADO DE COMPONENTES ---

  function renderHeader(container) {
    const state = cartStore.getState();
    const badgeCount = state.totalUnits;
    container.innerHTML = `
      <header class="sticky top-0 z-30 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#F28C00]/20 shadow-sm transition-all duration-200">
        <div class="max-w-xl mx-auto px-4 h-16 flex items-center justify-between">
          <div class="flex items-center gap-3 cursor-pointer select-none" id="header-brand-logo">
            <img 
              src="${RESTAURANT_CONFIG.logoPath}" 
              alt="Logo oficial LUCY Chicken Broaster" 
              class="w-11 h-11 rounded-full shadow-md border-2 border-[#F28C00] object-cover transition-transform active:scale-95"
              onerror="this.src='public/icons/icon-192.png'"
            />
            <div class="flex flex-col">
              <span class="font-barlow text-2xl font-black tracking-tight text-[#B51226] leading-none uppercase">
                LUCY
              </span>
              <span class="font-sans text-[11px] font-bold text-[#F28C00] tracking-wider uppercase leading-tight">
                Chicken Broaster
              </span>
            </div>
          </div>

          <button 
            id="btn-open-cart-drawer"
            aria-label="Ver carrito de compras"
            class="relative p-2.5 rounded-full bg-[#FFF4E8] text-[#B51226] border border-[#F28C00]/30 hover:bg-[#FFE8D0] active:scale-90 transition-all shadow-sm focus:outline-none flex items-center justify-center"
          >
            ${Icons.ShoppingBag("w-6 h-6 text-[#B51226]")}
            <span 
              id="header-cart-badge" 
              class="${badgeCount > 0 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'} absolute -top-1 -right-1 min-w-[22px] h-[22px] px-1 bg-[#B51226] text-white font-barlow font-bold text-xs rounded-full flex items-center justify-center border-2 border-[#FFFDF9] shadow-md transition-all duration-300"
            >
              ${badgeCount}
            </span>
          </button>
        </div>
      </header>
    `;

    const cartBtn = container.querySelector('#btn-open-cart-drawer');
    if (cartBtn) cartBtn.onclick = () => cartStore.setCartDrawerOpen(true);

    const brandLogo = container.querySelector('#header-brand-logo');
    if (brandLogo) brandLogo.onclick = () => cartStore.goToStage(1);
  }

  function renderWelcomeBanner(container) {
    container.innerHTML = `
      <section class="max-w-xl mx-auto px-4 pt-3 pb-1 select-none">
        <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#B51226] via-[#910D1E] to-[#B51226] p-4 text-white shadow-md border-b-2 border-[#F28C00]">
          <div class="absolute -right-6 -bottom-6 w-32 h-32 rounded-full border-8 border-[#F28C00]/20 pointer-events-none"></div>
          <div class="absolute right-4 top-2 text-[#FFAD32]/15 text-7xl font-barlow font-black pointer-events-none select-none">
            LUCY
          </div>
          <div class="relative z-10 flex flex-col gap-1 pr-6">
            <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F28C00]/25 backdrop-blur-sm border border-[#FFAD32]/40 w-fit">
              <span class="w-2 h-2 rounded-full bg-[#FFAD32] animate-pulse"></span>
              <span class="text-[11px] font-bold text-[#FFF4E8] tracking-wide uppercase">
                Menú Digital Oficial
              </span>
            </div>
            <h1 class="font-barlow text-2xl sm:text-3xl font-black tracking-tight text-[#FFFDF9] uppercase mt-1 leading-tight drop-shadow-sm">
              ¡El antojo empieza aquí! <span class="text-[#FFAD32]">🔥</span>
            </h1>
            <p class="font-sans text-xs sm:text-sm text-[#FFF4E8]/90 font-medium leading-snug">
              Arma tu pedido con el mejor sabor de <span class="font-bold text-white">LUCY Chicken Broaster</span>.
            </p>
          </div>
        </div>
      </section>
    `;
  }

  function renderStepProgress(container) {
    const state = cartStore.getState();
    const currentStage = state.currentStage;
    const steps = [
      { num: 1, title: 'Tu pedido' },
      { num: 2, title: 'Tus salsas' },
      { num: 3, title: 'Entrega' }
    ];

    container.innerHTML = `
      <nav aria-label="Progreso del pedido" class="max-w-xl mx-auto px-4 py-3 select-none">
        <div class="bg-[#FFFDF9] rounded-2xl p-2 shadow-sm border border-[#F28C00]/20 flex items-center justify-between">
          ${steps.map((step, idx) => {
            const isCurrent = step.num === currentStage;
            const isPassed = step.num < currentStage;
            let circleClass = 'bg-[#FFF4E8] text-[#786B64] border-gray-200';
            let textClass = 'text-[#786B64] font-medium';
            if (isCurrent) {
              circleClass = 'bg-[#B51226] text-white border-[#B51226] ring-2 ring-[#B51226]/20 font-bold';
              textClass = 'text-[#B51226] font-bold';
            } else if (isPassed) {
              circleClass = 'bg-[#F28C00] text-white border-[#F28C00]';
              textClass = 'text-[#321B12] font-semibold';
            }

            return `
              <div class="step-item flex-1 flex flex-col items-center cursor-pointer transition-all active:scale-95" data-step="${step.num}">
                <div class="flex items-center w-full justify-center">
                  ${idx > 0 ? `<div class="h-0.5 flex-1 ${step.num <= currentStage ? 'bg-[#F28C00]' : 'bg-[#FFF4E8]'}"></div>` : ''}
                  <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-barlow tracking-wider border transition-all ${circleClass}">
                    ${isPassed ? Icons.Check("w-4 h-4 text-white") : step.num}
                  </div>
                  ${idx < steps.length - 1 ? `<div class="h-0.5 flex-1 ${step.num < currentStage ? 'bg-[#F28C00]' : 'bg-[#FFF4E8]'}"></div>` : ''}
                </div>
                <span class="text-xs ${textClass} mt-1">${step.title}</span>
              </div>
            `;
          }).join('')}
        </div>
      </nav>
    `;

    container.querySelectorAll('.step-item').forEach(el => {
      const targetStep = parseInt(el.getAttribute('data-step'), 10);
      el.onclick = () => cartStore.goToStage(targetStep);
    });
  }

  function renderProductCard(card) {
    const totalCardUnits = card.variants.reduce((sum, v) => sum + cartStore.getVariantQuantity(v.id), 0);
    const isCardActive = totalCardUnits > 0;

    return `
      <article class="product-card group relative bg-[#FFFDF9] rounded-2xl overflow-hidden shadow-sm hover:shadow-md border-2 transition-all duration-200 flex flex-col justify-between ${isCardActive ? 'border-[#B51226] ring-2 ring-[#B51226]/10 shadow-md' : 'border-transparent'}" data-card-id="${card.cardId}">
        <div class="relative w-full aspect-[4/3] bg-[#FFF4E8] overflow-hidden flex items-center justify-center select-none">
          <img 
            src="${card.variants[0].image}" 
            alt="${card.name} - LUCY Chicken Broaster"
            loading="lazy"
            class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onerror="if(this.src !== '${card.variants[0].svgImage}') { this.src = '${card.variants[0].svgImage}'; }"
          />
          <div class="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-barlow font-bold uppercase tracking-wider bg-[#321B12]/80 text-[#FFF4E8] backdrop-blur-sm">
              ${card.category}
            </span>
            ${isCardActive ? `
              <span class="px-2 py-0.5 rounded-full text-[10px] font-barlow font-bold uppercase tracking-wider bg-[#B51226] text-white shadow-sm flex items-center gap-1">
                ${Icons.Check("w-3 h-3 text-white")} ${totalCardUnits} en carrito
              </span>
            ` : ''}
          </div>
        </div>

        <div class="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
          <div>
            <h2 class="font-barlow text-xl sm:text-2xl font-black text-[#321B12] uppercase tracking-tight leading-tight">
              ${card.name}
            </h2>
            <p class="font-sans text-xs text-[#786B64] mt-1 line-clamp-2">
              ${card.description}
            </p>
          </div>

          <div class="mt-3 space-y-2.5 pt-2 border-t border-[#FFF4E8]">
            ${card.variants.map(variant => {
              const qty = cartStore.getVariantQuantity(variant.id);
              const isVariantSelected = qty > 0;
              return `
                <div class="variant-row p-2 sm:p-2.5 rounded-xl border transition-all ${isVariantSelected ? 'bg-[#FFF4E8] border-[#F28C00]/40' : 'bg-white border-gray-100'}" data-variant-id="${variant.id}">
                  <div class="flex items-center justify-between gap-2 mb-2">
                    <div class="flex flex-col">
                      <span class="font-barlow font-bold text-sm sm:text-base text-[#321B12] leading-snug">
                        ${variant.presentation}
                      </span>
                      <span class="font-barlow font-black text-base sm:text-lg text-[#B51226]">
                        ${formatCOP(variant.price)}
                      </span>
                    </div>
                    ${variant.badge ? `<span class="text-[10px] font-semibold text-[#F28C00] bg-[#FFF4E8] px-1.5 py-0.5 rounded border border-[#F28C00]/30">${variant.badge}</span>` : ''}
                  </div>

                  <div class="flex items-center justify-end">
                    ${qty === 0 ? `
                      <button type="button" class="btn-add-initial w-full sm:w-auto px-4 py-2 rounded-xl bg-[#B51226] hover:bg-[#910D1E] active:scale-95 text-white font-barlow font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-all" data-action="increment" data-variant-id="${variant.id}">
                        ${Icons.Plus("w-4 h-4 text-white")}
                        <span>Agregar</span>
                      </button>
                    ` : `
                      <div class="inline-flex items-center bg-white border border-[#F28C00]/40 rounded-xl p-1 shadow-sm gap-2">
                        <button type="button" aria-label="Disminuir cantidad" class="btn-qty w-9 h-9 rounded-lg bg-[#FFF4E8] text-[#B51226] hover:bg-[#FFE0BE] active:scale-90 flex items-center justify-center transition-all" data-action="decrement" data-variant-id="${variant.id}">
                          ${qty === 1 ? Icons.Trash("w-4 h-4 text-[#B51226]") : Icons.Minus("w-4 h-4 text-[#B51226]")}
                        </button>
                        <span class="font-barlow font-black text-lg text-[#321B12] min-w-[28px] text-center select-none">${qty}</span>
                        <button type="button" aria-label="Aumentar cantidad" class="btn-qty w-9 h-9 rounded-lg bg-[#B51226] text-white hover:bg-[#910D1E] active:scale-90 flex items-center justify-center transition-all shadow-sm" data-action="increment" data-variant-id="${variant.id}">
                          ${Icons.Plus("w-4 h-4 text-white")}
                        </button>
                      </div>
                    `}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </article>
    `;
  }

  function attachProductCardListeners(container) {
    container.querySelectorAll('[data-action="increment"]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        cartStore.incrementItem(btn.getAttribute('data-variant-id'));
      };
    });
    container.querySelectorAll('[data-action="decrement"]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        cartStore.decrementItem(btn.getAttribute('data-variant-id'));
      };
    });
  }

  function renderCartBottomSheet(container) {
    const state = cartStore.getState();
    if (!state.isCartDrawerOpen) {
      container.innerHTML = '';
      return;
    }

    const items = state.items;
    const hasItems = items.length > 0;

    container.innerHTML = `
      <div id="cart-drawer-backdrop" class="fixed inset-0 z-50 bg-[#321B12]/60 backdrop-blur-sm transition-opacity duration-300"></div>
      <div class="fixed inset-x-0 bottom-0 z-50 max-w-lg mx-auto bg-[#FFFDF9] rounded-t-3xl shadow-2xl border-t border-[#F28C00]/30 max-h-[85vh] flex flex-col transform transition-transform duration-300 animate-slide-up">
        <div class="p-4 border-b border-[#FFF4E8] flex items-center justify-between select-none">
          <div class="flex items-center gap-2">
            <div class="p-2 rounded-xl bg-[#FFF4E8] text-[#B51226]">${Icons.ShoppingBag("w-5 h-5")}</div>
            <div>
              <h3 class="font-barlow text-xl font-black text-[#321B12] uppercase tracking-tight">Tu Carrito de Pedido</h3>
              <span class="text-xs text-[#786B64]">${state.totalUnits} ${state.totalUnits === 1 ? 'producto' : 'productos'}</span>
            </div>
          </div>
          <button id="btn-close-cart-drawer" aria-label="Cerrar carrito" class="p-2 rounded-full hover:bg-[#FFF4E8] text-[#786B64] transition-colors">${Icons.X("w-5 h-5")}</button>
        </div>

        <div class="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-[#FFF4E8]">
          ${!hasItems ? `
            <div class="py-12 text-center flex flex-col items-center justify-center text-[#786B64]">
              <div class="w-16 h-16 rounded-full bg-[#FFF4E8] flex items-center justify-center text-[#B51226] mb-3">${Icons.ShoppingBag("w-8 h-8")}</div>
              <p class="font-barlow font-bold text-lg text-[#321B12] uppercase">Tu carrito está vacío</p>
              <p class="text-xs text-[#786B64] mt-1 max-w-xs">Agrega presas de pollo broaster del menú para comenzar.</p>
            </div>
          ` : `
            ${items.map(item => {
              const variant = getVariantById(item.variantId);
              if (!variant) return '';
              const itemTotal = variant.price * item.quantity;
              return `
                <div class="pt-3 first:pt-0 flex items-center justify-between gap-3">
                  <div class="flex-1 min-w-0">
                    <span class="font-barlow font-black text-base text-[#321B12] uppercase block truncate">${variant.name} (${variant.presentation})</span>
                    <div class="flex items-center gap-2 mt-0.5 text-xs">
                      <span class="text-[#786B64]">${formatCOP(variant.price)} c/u</span>
                      <span class="font-bold text-[#B51226]">Total: ${formatCOP(itemTotal)}</span>
                    </div>
                  </div>
                  <div class="inline-flex items-center bg-[#FFF4E8] rounded-xl p-1 border border-[#F28C00]/30 gap-1.5 shrink-0">
                    <button type="button" class="btn-cart-dec w-8 h-8 rounded-lg bg-white text-[#B51226] flex items-center justify-center shadow-sm" data-variant-id="${variant.id}">
                      ${item.quantity === 1 ? Icons.Trash("w-3.5 h-3.5 text-[#B51226]") : Icons.Minus("w-3.5 h-3.5 text-[#B51226]")}
                    </button>
                    <span class="font-barlow font-black text-base text-[#321B12] min-w-[22px] text-center">${item.quantity}</span>
                    <button type="button" class="btn-cart-inc w-8 h-8 rounded-lg bg-[#B51226] text-white flex items-center justify-center shadow-sm" data-variant-id="${variant.id}">
                      ${Icons.Plus("w-3.5 h-3.5 text-white")}
                    </button>
                  </div>
                </div>
              `;
            }).join('')}
          `}
        </div>

        ${hasItems ? `
          <div class="p-4 bg-[#FFFDF9] border-t border-[#FFF4E8] select-none pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
            <div class="flex items-center justify-between mb-3">
              <span class="font-barlow font-bold text-base uppercase text-[#786B64]">Subtotal de productos:</span>
              <span class="font-barlow font-black text-2xl text-[#B51226]">${formatCOP(state.subtotal, true)}</span>
            </div>
            <button id="btn-cart-proceed" class="w-full py-3.5 rounded-2xl bg-[#B51226] hover:bg-[#910D1E] active:scale-98 text-white font-barlow font-black text-lg uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all">
              <span>Continuar con salsas</span>
              ${Icons.ChevronRight("w-5 h-5 text-white")}
            </button>
          </div>
        ` : ''}
      </div>
    `;

    const backdrop = container.querySelector('#cart-drawer-backdrop');
    if (backdrop) backdrop.onclick = () => cartStore.setCartDrawerOpen(false);

    const closeBtn = container.querySelector('#btn-close-cart-drawer');
    if (closeBtn) closeBtn.onclick = () => cartStore.setCartDrawerOpen(false);

    const proceedBtn = container.querySelector('#btn-cart-proceed');
    if (proceedBtn) {
      proceedBtn.onclick = () => {
        cartStore.setCartDrawerOpen(false);
        cartStore.goToStage(2);
      };
    }

    container.querySelectorAll('.btn-cart-inc').forEach(btn => {
      btn.onclick = () => cartStore.incrementItem(btn.getAttribute('data-variant-id'));
    });
    container.querySelectorAll('.btn-cart-dec').forEach(btn => {
      btn.onclick = () => cartStore.decrementItem(btn.getAttribute('data-variant-id'));
    });
  }

  function renderStickyBottomBar(container) {
    const state = cartStore.getState();
    const stage = state.currentStage;
    const hasItems = state.hasItems;

    let btnText = 'SIGUIENTE';
    let btnIcon = Icons.ChevronRight("w-5 h-5");
    let isDisabled = !hasItems;

    if (stage === 1) btnText = 'SIGUIENTE';
    else if (stage === 2) btnText = 'CONTINUAR';
    else if (stage === 3) {
      btnText = 'REVISAR PEDIDO';
      btnIcon = Icons.WhatsApp("w-5 h-5");
    }

    container.innerHTML = `
      <div class="fixed bottom-0 inset-x-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-t border-[#F28C00]/30 shadow-2xl transition-all duration-300 pb-[env(safe-area-inset-bottom,0px)]">
        <div class="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div class="flex flex-col cursor-pointer select-none" id="bottom-bar-summary-trigger">
            <span class="font-sans text-[11px] font-bold uppercase tracking-wider text-[#786B64]">
              ${stage === 3 && state.deliveryType === 'delivery' ? 'Subtotal productos' : 'Total de tu pedido'}
            </span>
            <span class="font-barlow text-2xl font-black text-[#B51226] leading-none">
              ${formatCOP(state.subtotal)}
            </span>
            <span class="text-[10px] text-[#F28C00] font-semibold mt-0.5">
              ${state.totalUnits} ${state.totalUnits === 1 ? 'unidad' : 'unidades'} • Ver bolsa
            </span>
          </div>

          <button 
            id="btn-sticky-action"
            ${isDisabled ? 'disabled' : ''}
            class="flex-1 sm:flex-initial sm:min-w-[200px] py-3.5 px-6 rounded-2xl font-barlow font-black text-lg uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 select-none ${
              isDisabled ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' : 'bg-[#B51226] hover:bg-[#910D1E] text-white shadow-[#B51226]/30 ring-2 ring-[#B51226]/20'
            }"
          >
            <span>${btnText}</span>
            ${btnIcon}
          </button>
        </div>
      </div>
    `;

    const actionBtn = container.querySelector('#btn-sticky-action');
    if (actionBtn && !isDisabled) {
      actionBtn.onclick = () => {
        if (stage === 1) {
          cartStore.goToStage(2);
        } else if (stage === 2) {
          const advanced = cartStore.goToStage(3);
          if (!advanced) {
            window.dispatchEvent(new CustomEvent('lucy-toast', {
              detail: { message: 'Por favor elige las salsas de cada presa antes de continuar 🥫', type: 'warning' }
            }));
          }
        } else if (stage === 3) {
          const validation = cartStore.validateDeliveryForm();
          if (!validation.isValid) {
            window.dispatchEvent(new CustomEvent('lucy-delivery-validation-failed', { detail: { errors: validation.errors } }));
            window.dispatchEvent(new CustomEvent('lucy-toast', { detail: { message: 'Completa los datos requeridos para tu entrega 🛵', type: 'warning' } }));
            return;
          }
          cartStore.setReviewModalOpen(true);
        }
      };
    }

    const summaryTrigger = container.querySelector('#bottom-bar-summary-trigger');
    if (summaryTrigger) summaryTrigger.onclick = () => cartStore.setCartDrawerOpen(true);
  }

  function renderSauceCustomizer(container) {
    const state = cartStore.getState();
    const items = state.items;
    const errors = state.sauceErrors || {};

    container.innerHTML = `
      <div class="max-w-xl mx-auto px-4 py-2 pb-28">
        <div class="mb-5 text-center select-none">
          <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF4E8] text-[#B51226] border border-[#F28C00]/30 font-barlow font-bold text-xs uppercase tracking-wider mb-2">
            <span>Etapa 2 de 3</span>
          </div>
          <h2 class="font-barlow text-2xl sm:text-3xl font-black text-[#321B12] uppercase tracking-tight">
            ¡Dale tu toque de sabor! <span class="text-[#F28C00]">🥫</span>
          </h2>
          <p class="font-sans text-xs sm:text-sm text-[#786B64] mt-1 max-w-md mx-auto">
            Selecciona las salsas para acompañar tu pollo broaster (hasta 2 por cada unidad).
          </p>
        </div>

        <div class="mb-4">
          <button id="btn-back-to-menu" class="inline-flex items-center gap-1.5 text-xs font-barlow font-bold uppercase tracking-wider text-[#B51226] hover:text-[#910D1E] bg-[#FFF4E8] px-3 py-1.5 rounded-xl border border-[#F28C00]/30 transition-all active:scale-95">
            ${Icons.ChevronLeft("w-4 h-4 text-[#B51226]")}
            <span>← Volver al menú de presas</span>
          </button>
        </div>

        <div class="space-y-6">
          ${items.map(item => {
            const variant = getVariantById(item.variantId);
            if (!variant) return '';
            return `
              <div class="bg-[#FFFDF9] rounded-2xl p-4 shadow-sm border border-[#F28C00]/20 space-y-4">
                <div class="flex items-center justify-between border-b border-[#FFF4E8] pb-2">
                  <div class="flex items-center gap-2">
                    <span class="text-xl">🍗</span>
                    <div>
                      <h3 class="font-barlow text-lg font-black text-[#321B12] uppercase leading-tight">${variant.name}</h3>
                      <span class="text-xs text-[#786B64]">${item.quantity} ${item.quantity === 1 ? 'unidad' : 'unidades'} (${variant.presentation})</span>
                    </div>
                  </div>
                  ${item.quantity > 1 ? `
                    <button type="button" class="btn-copy-all text-[11px] font-sans font-bold text-[#F28C00] hover:text-[#B51226] bg-[#FFF4E8] px-2.5 py-1.5 rounded-lg border border-[#F28C00]/30 active:scale-95 transition-all" data-variant-id="${variant.id}" data-source-unit="0">
                      ⚡ Aplicar a todas
                    </button>
                  ` : ''}
                </div>

                <div class="space-y-4">
                  ${Array.from({ length: item.quantity }).map((_, unitIdx) => {
                    const selectedSauces = item.unitSauces?.[unitIdx] || [];
                    const isSinSalsa = selectedSauces.includes('sin-salsa');
                    const errorKey = `${item.variantId}-${unitIdx}`;
                    const hasError = !!errors[errorKey];

                    let counterText = '0 de 2 salsas seleccionadas';
                    let counterColor = 'text-[#786B64]';
                    if (isSinSalsa) {
                      counterText = 'Sin salsa seleccionada';
                      counterColor = 'text-[#F28C00] font-bold';
                    } else if (selectedSauces.length === 1) {
                      counterText = '1 de 2 salsas seleccionadas';
                      counterColor = 'text-[#B51226] font-bold';
                    } else if (selectedSauces.length === 2) {
                      counterText = '2 de 2 salsas (completo)';
                      counterColor = 'text-green-700 font-bold';
                    }

                    return `
                      <div class="unit-sauce-box rounded-xl p-3 border transition-all ${hasError ? 'border-red-500 bg-red-50/50' : 'border-gray-100 bg-[#FFFDF9]'}" id="unit-box-${item.variantId}-${unitIdx}">
                        <div class="flex items-center justify-between mb-2">
                          <span class="font-barlow font-bold text-sm text-[#321B12] uppercase tracking-wide">
                            ${item.quantity > 1 ? `Unidad ${unitIdx + 1}` : 'Tu presa'}
                          </span>
                          <span class="text-xs ${counterColor} font-sans">${counterText}</span>
                        </div>

                        ${hasError ? `<p class="text-xs text-red-600 font-medium mb-2 flex items-center gap-1">⚠️ ${errors[errorKey]}</p>` : ''}

                        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          ${SAUCES_CATALOG.map(sauce => {
                            const isSelected = selectedSauces.includes(sauce.id);
                            let btnStyle = 'bg-white border-gray-200 text-[#321B12] hover:border-[#F28C00]/50';
                            if (isSelected) {
                              btnStyle = sauce.isNone ? 'bg-[#321B12] text-white border-[#321B12] font-bold shadow-sm' : 'bg-[#B51226] text-white border-[#B51226] font-bold shadow-sm ring-1 ring-[#B51226]/30';
                            }
                            return `
                              <button type="button" class="sauce-btn p-2 rounded-xl border text-left flex items-center justify-between gap-1.5 transition-all active:scale-95 text-xs select-none ${btnStyle}" data-variant-id="${item.variantId}" data-unit-index="${unitIdx}" data-sauce-id="${sauce.id}">
                                <div class="flex items-center gap-1.5 truncate">
                                  <span>${sauce.emoji}</span>
                                  <span class="truncate">${sauce.name}</span>
                                </div>
                                ${isSelected ? Icons.Check("w-3.5 h-3.5 text-white shrink-0") : ''}
                              </button>
                            `;
                          }).join('')}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const backBtn = container.querySelector('#btn-back-to-menu');
    if (backBtn) backBtn.onclick = () => cartStore.goToStage(1);

    container.querySelectorAll('.sauce-btn').forEach(btn => {
      btn.onclick = () => {
        cartStore.toggleSauceForUnit(
          btn.getAttribute('data-variant-id'),
          parseInt(btn.getAttribute('data-unit-index'), 10),
          btn.getAttribute('data-sauce-id')
        );
      };
    });

    container.querySelectorAll('.btn-copy-all').forEach(btn => {
      btn.onclick = () => {
        cartStore.applySaucesToAllUnits(
          btn.getAttribute('data-variant-id'),
          parseInt(btn.getAttribute('data-source-unit'), 10)
        );
        window.dispatchEvent(new CustomEvent('lucy-toast', {
          detail: { message: 'Salsas copiadas a todas las unidades de este producto ✨', type: 'success' }
        }));
      };
    });
  }

  function renderDeliveryStage(container) {
    const state = cartStore.getState();
    const deliveryType = state.deliveryType;
    const info = state.customerInfo;

    container.innerHTML = `
      <div class="max-w-xl mx-auto px-4 py-2 pb-28">
        <div class="mb-5 text-center select-none">
          <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFF4E8] text-[#B51226] border border-[#F28C00]/30 font-barlow font-bold text-xs uppercase tracking-wider mb-2">
            <span>Etapa 3 de 3</span>
          </div>
          <h2 class="font-barlow text-2xl sm:text-3xl font-black text-[#321B12] uppercase tracking-tight">
            ¿Cómo quieres tu pedido?
          </h2>
          <p class="font-sans text-xs sm:text-sm text-[#786B64] mt-1 max-w-md mx-auto">
            Elige si prefieres recogerlo en nuestro local o recibirlo por domiciliario.
          </p>
        </div>

        <div class="mb-4">
          <button id="btn-back-to-sauces" class="inline-flex items-center gap-1.5 text-xs font-barlow font-bold uppercase tracking-wider text-[#B51226] hover:text-[#910D1E] bg-[#FFF4E8] px-3 py-1.5 rounded-xl border border-[#F28C00]/30 transition-all active:scale-95">
            ${Icons.ChevronLeft("w-4 h-4 text-[#B51226]")}
            <span>← Volver a personalizar salsas</span>
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 select-none">
          <div class="delivery-card p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${deliveryType === 'delivery' ? 'bg-[#FFFDF9] border-[#B51226] ring-2 ring-[#B51226]/10 shadow-md' : 'bg-white border-gray-200 hover:border-[#F28C00]/40 shadow-sm opacity-80'}" data-type="delivery">
            <div class="flex items-start gap-3">
              <div class="p-3 rounded-2xl ${deliveryType === 'delivery' ? 'bg-[#B51226] text-white' : 'bg-[#FFF4E8] text-[#B51226]'} transition-colors">${Icons.Bike("w-6 h-6")}</div>
              <div>
                <div class="flex items-center gap-1.5">
                  <h3 class="font-barlow text-lg font-black text-[#321B12] uppercase">Por domiciliario</h3>
                  ${deliveryType === 'delivery' ? Icons.Check("w-4 h-4 text-[#B51226]") : ''}
                </div>
                <p class="font-sans text-xs text-[#786B64] mt-1 leading-snug">Recibe tu pedido en la dirección que nos indiques.</p>
              </div>
            </div>
            <span class="mt-3 text-[11px] font-semibold text-[#F28C00] bg-[#FFF4E8] px-2 py-0.5 rounded-md w-fit">Tarifa confirmada por WhatsApp</span>
          </div>

          <div class="delivery-card p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${deliveryType === 'pickup' ? 'bg-[#FFFDF9] border-[#B51226] ring-2 ring-[#B51226]/10 shadow-md' : 'bg-white border-gray-200 hover:border-[#F28C00]/40 shadow-sm opacity-80'}" data-type="pickup">
            <div class="flex items-start gap-3">
              <div class="p-3 rounded-2xl ${deliveryType === 'pickup' ? 'bg-[#B51226] text-white' : 'bg-[#FFF4E8] text-[#B51226]'} transition-colors">${Icons.Store("w-6 h-6")}</div>
              <div>
                <div class="flex items-center gap-1.5">
                  <h3 class="font-barlow text-lg font-black text-[#321B12] uppercase">Lo recogeré</h3>
                  ${deliveryType === 'pickup' ? Icons.Check("w-4 h-4 text-[#B51226]") : ''}
                </div>
                <p class="font-sans text-xs text-[#786B64] mt-1 leading-snug">Recoge tu pedido directamente en LUCY.</p>
              </div>
            </div>
            <span class="mt-3 text-[11px] font-semibold text-[#321B12] bg-[#FFF4E8] px-2 py-0.5 rounded-md w-fit">Sin costo de envío</span>
          </div>
        </div>

        ${deliveryType === 'pickup' ? `
          <div class="bg-[#FFFDF9] rounded-2xl p-5 shadow-sm border border-[#F28C00]/20 space-y-4">
            <div class="flex items-center gap-3 text-[#B51226]">
              ${Icons.Store("w-6 h-6 text-[#B51226]")}
              <div>
                <h4 class="font-barlow text-lg font-black text-[#321B12] uppercase leading-tight">Listo para recoger en el restaurante</h4>
                <p class="text-xs text-[#786B64]">No requieres ingresar dirección de domicilio.</p>
              </div>
            </div>
            ${RESTAURANT_CONFIG.physicalAddress ? `
              <div class="p-3 bg-[#FFF4E8] rounded-xl border border-[#F28C00]/30 text-xs">
                <span class="font-bold text-[#321B12] block">📍 Dirección de recogida:</span>
                <span class="text-[#786B64]">${RESTAURANT_CONFIG.physicalAddress}</span>
              </div>
            ` : `
              <div class="p-3 bg-[#FFF4E8] rounded-xl border border-[#F28C00]/30 text-xs text-[#786B64]">
                ℹ️ Te indicaremos la sede y el tiempo estimado para recoger tu pedido por WhatsApp.
              </div>
            `}
          </div>
        ` : `
          <form id="delivery-form" class="space-y-4" novalidate onsubmit="return false;">
            <div class="bg-[#FFFDF9] rounded-2xl p-4 sm:p-5 shadow-sm border border-[#F28C00]/20 space-y-4">
              <h4 class="font-barlow text-lg font-black text-[#321B12] uppercase tracking-wide border-b border-[#FFF4E8] pb-2 flex items-center gap-2">
                ${Icons.User("w-5 h-5 text-[#B51226]")}
                <span>Datos del cliente</span>
              </h4>
              <div>
                <label for="input-customer-name" class="block font-barlow font-bold text-xs uppercase tracking-wider text-[#321B12] mb-1">
                  ¿Cuál es tu nombre? <span class="text-red-600">*</span>
                </label>
                <input type="text" id="input-customer-name" name="name" value="${info.name || ''}" placeholder="Escribe tu nombre" required class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#B51226] focus:ring-2 focus:ring-[#B51226]/20 bg-white text-sm text-[#321B12] outline-none transition-all placeholder:text-gray-400" />
                <p id="err-name" class="text-xs text-red-600 font-medium mt-1 hidden"></p>
              </div>
              <div>
                <label for="input-customer-phone" class="block font-barlow font-bold text-xs uppercase tracking-wider text-[#321B12] mb-1">
                  Número de contacto <span class="text-red-600">*</span>
                </label>
                <div class="relative">
                  <span class="absolute left-3.5 top-3.5 text-sm font-bold text-[#786B64] select-none">🇨🇴 +57</span>
                  <input type="tel" id="input-customer-phone" name="phone" value="${info.phone || ''}" placeholder="300 123 4567" pattern="[0-9]*" inputmode="numeric" required class="w-full pl-20 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#B51226] focus:ring-2 focus:ring-[#B51226]/20 bg-white text-sm text-[#321B12] outline-none transition-all placeholder:text-gray-400 font-medium" />
                </div>
                <p id="err-phone" class="text-xs text-red-600 font-medium mt-1 hidden"></p>
              </div>
            </div>

            <div class="bg-[#FFFDF9] rounded-2xl p-4 sm:p-5 shadow-sm border border-[#F28C00]/20 space-y-4">
              <h4 class="font-barlow text-lg font-black text-[#321B12] uppercase tracking-wide border-b border-[#FFF4E8] pb-2 flex items-center gap-2">
                ${Icons.MapPin("w-5 h-5 text-[#B51226]")}
                <span>Dirección de entrega</span>
              </h4>
              <div class="space-y-2">
                <label class="block font-sans text-xs font-semibold text-[#786B64]">¿Cómo deseas compartir tu dirección?</label>
                <div class="grid grid-cols-2 gap-2 select-none">
                  <button type="button" class="addr-mode-btn p-3 rounded-xl border text-xs font-barlow font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${info.addressMode === 'written' ? 'bg-[#B51226] text-white border-[#B51226] shadow-sm' : 'bg-white text-[#321B12] border-gray-200 hover:border-[#F28C00]'}" data-mode="written">
                    <span>✍️ La escribiré</span>
                  </button>
                  <button type="button" class="addr-mode-btn p-3 rounded-xl border text-xs font-barlow font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all ${info.addressMode === 'whatsapp' ? 'bg-[#B51226] text-white border-[#B51226] shadow-sm' : 'bg-white text-[#321B12] border-gray-200 hover:border-[#F28C00]'}" data-mode="whatsapp">
                    <span>💬 Por WhatsApp</span>
                  </button>
                </div>
              </div>
              ${info.addressMode === 'written' ? `
                <div class="space-y-1">
                  <label for="input-written-address" class="block font-barlow font-bold text-xs uppercase tracking-wider text-[#321B12]">Dirección completa <span class="text-red-600">*</span></label>
                  <textarea id="input-written-address" name="writtenAddress" rows="3" placeholder="Escribe tu dirección, barrio y referencias para encontrar el lugar" class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#B51226] focus:ring-2 focus:ring-[#B51226]/20 bg-white text-sm text-[#321B12] outline-none transition-all placeholder:text-gray-400">${info.writtenAddress || ''}</textarea>
                  <p id="err-address" class="text-xs text-red-600 font-medium hidden"></p>
                </div>
              ` : `
                <div class="p-3.5 rounded-xl bg-[#FFF4E8] border border-[#F28C00]/30 text-xs text-[#786B64] flex items-center gap-2">
                  <span>📍</span>
                  <span>Podrás enviar tu ubicación en tiempo real o escribir la dirección directamente al restaurante por WhatsApp.</span>
                </div>
              `}
            </div>

            <div class="bg-[#FFFDF9] rounded-2xl p-4 sm:p-5 shadow-sm border border-[#F28C00]/20 space-y-4">
              <h4 class="font-barlow text-lg font-black text-[#321B12] uppercase tracking-wide border-b border-[#FFF4E8] pb-2 flex items-center gap-2">
                ${Icons.CreditCard("w-5 h-5 text-[#B51226]")}
                <span>Método de pago</span>
              </h4>
              <div class="grid grid-cols-2 gap-3 select-none">
                <button type="button" class="pay-btn p-3.5 rounded-xl border-2 text-left flex flex-col justify-between transition-all ${info.paymentMethod === 'nequi' ? 'bg-[#FFF4E8] border-[#B51226] ring-1 ring-[#B51226]/30 shadow-sm' : 'bg-white border-gray-200 hover:border-[#F28C00]/40'}" data-method="nequi">
                  <div class="flex items-center justify-between w-full">
                    <span class="font-barlow font-black text-lg text-[#321B12] uppercase">NEQUI</span>
                    ${info.paymentMethod === 'nequi' ? Icons.Check("w-4 h-4 text-[#B51226]") : ''}
                  </div>
                  <span class="text-[11px] text-[#786B64] mt-1 font-medium">Transferencia</span>
                </button>
                <button type="button" class="pay-btn p-3.5 rounded-xl border-2 text-left flex flex-col justify-between transition-all ${info.paymentMethod === 'efectivo' ? 'bg-[#FFF4E8] border-[#B51226] ring-1 ring-[#B51226]/30 shadow-sm' : 'bg-white border-gray-200 hover:border-[#F28C00]/40'}" data-method="efectivo">
                  <div class="flex items-center justify-between w-full">
                    <span class="font-barlow font-black text-lg text-[#321B12] uppercase">EFECTIVO</span>
                    ${info.paymentMethod === 'efectivo' ? Icons.Check("w-4 h-4 text-[#B51226]") : ''}
                  </div>
                  <span class="text-[11px] text-[#786B64] mt-1 font-medium">Contra entrega</span>
                </button>
              </div>

              <div class="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                <span class="text-base shrink-0">🚚</span>
                <div>
                  <span class="font-bold block">Tarifa de entrega:</span>
                  <p>El costo del domicilio, si corresponde, será confirmado por WhatsApp.</p>
                </div>
              </div>
            </div>
          </form>
        `}
      </div>
    `;

    const backBtn = container.querySelector('#btn-back-to-sauces');
    if (backBtn) backBtn.onclick = () => cartStore.goToStage(2);

    container.querySelectorAll('.delivery-card').forEach(card => {
      card.onclick = () => cartStore.setDeliveryType(card.getAttribute('data-type'));
    });

    const nameInput = container.querySelector('#input-customer-name');
    if (nameInput) {
      nameInput.oninput = (e) => {
        cartStore.updateCustomerInfo({ name: e.target.value });
        const el = container.querySelector('#err-name');
        if (el) el.classList.add('hidden');
      };
    }

    const phoneInput = container.querySelector('#input-customer-phone');
    if (phoneInput) {
      phoneInput.oninput = (e) => {
        cartStore.updateCustomerInfo({ phone: e.target.value });
        const el = container.querySelector('#err-phone');
        if (el) el.classList.add('hidden');
      };
    }

    const writtenAddrInput = container.querySelector('#input-written-address');
    if (writtenAddrInput) {
      writtenAddrInput.oninput = (e) => {
        cartStore.updateCustomerInfo({ writtenAddress: e.target.value });
        const el = container.querySelector('#err-address');
        if (el) el.classList.add('hidden');
      };
    }

    container.querySelectorAll('.addr-mode-btn').forEach(btn => {
      btn.onclick = () => cartStore.updateCustomerInfo({ addressMode: btn.getAttribute('data-mode') });
    });

    container.querySelectorAll('.pay-btn').forEach(btn => {
      btn.onclick = () => cartStore.updateCustomerInfo({ paymentMethod: btn.getAttribute('data-method') });
    });
  }

  function renderOrderReviewModal(container) {
    const state = cartStore.getState();
    if (!state.isReviewModalOpen) {
      container.innerHTML = '';
      return;
    }

    const orderData = cartStore.getOrderData();
    const { url, rawMessage } = generateWhatsAppLink(orderData);

    container.innerHTML = `
      <div id="review-modal-backdrop" class="fixed inset-0 z-50 bg-[#321B12]/75 backdrop-blur-sm transition-opacity"></div>
      <div class="fixed inset-x-0 bottom-0 sm:inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
        <div class="pointer-events-auto w-full max-w-lg bg-[#FFFDF9] rounded-t-3xl sm:rounded-3xl shadow-2xl border-t sm:border border-[#F28C00]/30 max-h-[90vh] flex flex-col overflow-hidden animate-slide-up">
          <div class="p-4 border-b border-[#FFF4E8] bg-[#FFF4E8]/50 flex items-center justify-between select-none">
            <div class="flex items-center gap-2">
              <div class="p-2 rounded-xl bg-[#B51226] text-white">${Icons.WhatsApp("w-5 h-5")}</div>
              <div>
                <h3 class="font-barlow text-xl font-black text-[#321B12] uppercase tracking-tight leading-none">Revisa tu pedido</h3>
                <span class="text-xs text-[#786B64] font-medium">Ref: #${orderData.orderRef}</span>
              </div>
            </div>
            <button id="btn-close-review-modal" class="p-2 rounded-full hover:bg-white text-[#786B64] transition-colors" aria-label="Cerrar revisión">${Icons.X("w-5 h-5")}</button>
          </div>

          <div class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs sm:text-sm text-[#321B12]">
            <div class="bg-white p-3.5 rounded-2xl border border-gray-100 shadow-sm space-y-2.5">
              <div class="flex items-center justify-between border-b border-gray-100 pb-2">
                <span class="font-barlow font-bold text-sm uppercase text-[#786B64]">Productos seleccionados (${orderData.totalUnits})</span>
                <button id="btn-edit-items" class="text-xs font-barlow font-bold text-[#B51226] hover:underline uppercase">Editar menú</button>
              </div>
              <div class="space-y-3 divide-y divide-gray-50">
                ${orderData.items.map(item => {
                  const variant = getVariantById(item.variantId);
                  if (!variant) return '';
                  return `
                    <div class="pt-2 first:pt-0">
                      <div class="flex items-center justify-between">
                        <span class="font-barlow font-bold text-sm text-[#321B12]">${item.quantity}x ${variant.name} (${variant.presentation})</span>
                        <span class="font-barlow font-black text-sm text-[#B51226]">${formatCOP(variant.price * item.quantity)}</span>
                      </div>
                      <div class="mt-1 pl-2 border-l-2 border-[#F28C00]/40 space-y-0.5 text-xs text-[#786B64]">
                        ${item.unitSauces?.map((sauces, idx) => {
                          let text = 'Sin salsa';
                          if (sauces && sauces.length > 0 && !sauces.includes('sin-salsa')) {
                            text = sauces.map(s => getSauceById(s)?.name || s).join(' y ');
                          }
                          return `<div><span class="font-medium text-[#321B12]">${item.quantity > 1 ? `Unidad ${idx + 1}:` : 'Salsas:'}</span> ${text}</div>`;
                        }).join('')}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <div class="bg-white p-3.5 rounded-2xl border border-gray-100 shadow-sm space-y-2">
              <div class="flex items-center justify-between border-b border-gray-100 pb-2">
                <span class="font-barlow font-bold text-sm uppercase text-[#786B64]">Detalles de Entrega</span>
                <button id="btn-edit-delivery" class="text-xs font-barlow font-bold text-[#B51226] hover:underline uppercase">Cambiar</button>
              </div>
              <div class="space-y-1.5 text-xs">
                <div class="flex justify-between">
                  <span class="text-[#786B64]">Método:</span>
                  <span class="font-bold text-[#321B12]">${orderData.deliveryType === 'delivery' ? '🛵 Por domiciliario' : '🏬 Lo recogeré'}</span>
                </div>
                ${orderData.deliveryType === 'delivery' ? `
                  <div class="flex justify-between"><span class="text-[#786B64]">Nombre:</span><span class="font-bold text-[#321B12]">${orderData.customerInfo.name}</span></div>
                  <div class="flex justify-between"><span class="text-[#786B64]">Contacto:</span><span class="font-bold text-[#321B12]">+57 ${orderData.customerInfo.phoneFormatted || orderData.customerInfo.phone}</span></div>
                  <div class="flex justify-between"><span class="text-[#786B64]">Dirección:</span><span class="font-medium text-[#321B12]">${orderData.customerInfo.addressMode === 'written' ? orderData.customerInfo.writtenAddress : '💬 Por chat'}</span></div>
                  <div class="flex justify-between"><span class="text-[#786B64]">Pago:</span><span class="font-bold text-[#B51226] uppercase">${orderData.customerInfo.paymentMethod}</span></div>
                ` : ''}
              </div>
            </div>

            <div class="bg-[#FFF4E8] p-3.5 rounded-2xl border border-[#F28C00]/30 space-y-1.5">
              <div class="flex justify-between items-center">
                <span class="font-barlow font-bold text-sm uppercase text-[#321B12]">Subtotal de productos:</span>
                <span class="font-barlow font-black text-xl text-[#B51226]">${formatCOP(orderData.subtotal, true)}</span>
              </div>
              <div class="flex justify-between items-center text-xs text-[#786B64]">
                <span>Costo de domicilio:</span>
                <span class="font-semibold text-[#F28C00]">${orderData.deliveryType === 'delivery' ? 'Pendiente por confirmar' : '$0 COP'}</span>
              </div>
            </div>

            <div class="p-3 bg-green-50 rounded-xl border border-green-200 text-xs text-green-900 space-y-1">
              <p class="leading-relaxed">Al presionar el botón se abrirá WhatsApp con el pedido precargado. Solo debes presionar <strong>"Enviar"</strong> en el chat.</p>
            </div>
          </div>

          <div class="p-4 bg-[#FFFDF9] border-t border-[#FFF4E8] space-y-2 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] select-none">
            <a href="${url}" target="_blank" rel="noopener noreferrer" id="btn-confirm-whatsapp" class="w-full py-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-barlow font-black text-lg uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-green-600/30 transition-all text-center">
              ${Icons.WhatsApp("w-6 h-6 text-white")}
              <span>Enviar pedido por WhatsApp</span>
            </a>
            <div class="grid grid-cols-2 gap-2 pt-1">
              <button type="button" id="btn-copy-order-msg" class="py-2.5 px-3 rounded-xl bg-[#FFF4E8] text-[#321B12] text-xs font-barlow font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-[#F28C00]/30 transition-all">
                ${Icons.Copy("w-4 h-4 text-[#B51226]")}
                <span>Copiar mensaje</span>
              </button>
              <button type="button" id="btn-return-edit" class="py-2.5 px-3 rounded-xl bg-white text-[#786B64] text-xs font-barlow font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-gray-200 transition-all">
                <span>Editar pedido</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    const closeModal = () => cartStore.setReviewModalOpen(false);
    const backdrop = container.querySelector('#review-modal-backdrop');
    if (backdrop) backdrop.onclick = closeModal;
    const closeBtn = container.querySelector('#btn-close-review-modal');
    if (closeBtn) closeBtn.onclick = closeModal;
    const returnBtn = container.querySelector('#btn-return-edit');
    if (returnBtn) returnBtn.onclick = closeModal;

    const editItemsBtn = container.querySelector('#btn-edit-items');
    if (editItemsBtn) {
      editItemsBtn.onclick = () => {
        closeModal();
        cartStore.goToStage(1);
      };
    }

    const editDeliveryBtn = container.querySelector('#btn-edit-delivery');
    if (editDeliveryBtn) {
      editDeliveryBtn.onclick = () => {
        closeModal();
        cartStore.goToStage(3);
      };
    }

    const copyBtn = container.querySelector('#btn-copy-order-msg');
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(rawMessage);
          window.dispatchEvent(new CustomEvent('lucy-toast', {
            detail: { message: '¡Mensaje copiado al portapapeles! 📋', type: 'success' }
          }));
        } catch (e) {
          const ta = document.createElement('textarea');
          ta.value = rawMessage;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          window.dispatchEvent(new CustomEvent('lucy-toast', {
            detail: { message: '¡Mensaje copiado al portapapeles! 📋', type: 'success' }
          }));
        }
      };
    }
  }

  // --- 10. NOTIFICACIONES TOAST ---
  let activeToastTimeout = null;
  function initToastSystem(container) {
    window.addEventListener('lucy-toast', (event) => {
      const { message, type = 'info', duration = 3000 } = event.detail || {};
      showToast(container, message, type, duration);
    });
    window.addEventListener('lucy-sauce-limit-reached', (event) => {
      const { max } = event.detail || { max: 2 };
      showToast(container, `Máximo ${max} salsas por cada presa de pollo 🍗`, 'warning', 3000);
    });
  }

  function showToast(container, message, type, duration) {
    if (activeToastTimeout) clearTimeout(activeToastTimeout);
    let bgClass = 'bg-[#321B12] text-white border-[#F28C00]';
    if (type === 'warning') bgClass = 'bg-[#B51226] text-white border-[#FFAD32]';
    if (type === 'success') bgClass = 'bg-emerald-800 text-white border-emerald-400';

    container.innerHTML = `
      <div class="fixed top-20 inset-x-4 z-50 flex justify-center pointer-events-none animate-fade-in select-none">
        <div class="pointer-events-auto max-w-sm px-4 py-3 rounded-2xl shadow-2xl border ${bgClass} text-xs sm:text-sm font-medium flex items-center gap-2 transform transition-all duration-300">
          <span>${message}</span>
        </div>
      </div>
    `;
    activeToastTimeout = setTimeout(() => { container.innerHTML = ''; }, duration);
  }

  // --- 11. INICIALIZADOR DE LA APP ---
  function initApp() {
    const appContainer = document.getElementById('app');
    if (!appContainer) return;

    appContainer.innerHTML = `
      <div class="min-h-screen bg-[#FFF4E8] text-[#321B12] flex flex-col font-sans antialiased selection:bg-[#B51226] selection:text-white pb-20">
        <div id="toast-root"></div>
        <div id="header-root"></div>
        <div id="welcome-root"></div>
        <div id="progress-root"></div>
        <main id="stage-root" class="flex-1 w-full"></main>
        <div id="sticky-bar-root"></div>
        <div id="cart-drawer-root"></div>
        <div id="review-modal-root"></div>
      </div>
    `;

    const toastRoot = document.getElementById('toast-root');
    const headerRoot = document.getElementById('header-root');
    const welcomeRoot = document.getElementById('welcome-root');
    const progressRoot = document.getElementById('progress-root');
    const stageRoot = document.getElementById('stage-root');
    const stickyBarRoot = document.getElementById('sticky-bar-root');
    const cartDrawerRoot = document.getElementById('cart-drawer-root');
    const reviewModalRoot = document.getElementById('review-modal-root');

    initToastSystem(toastRoot);

    window.addEventListener('lucy-delivery-validation-failed', (e) => {
      const errors = e.detail?.errors || {};
      const nameErr = document.getElementById('err-name');
      if (nameErr) {
        if (errors.name) { nameErr.textContent = errors.name; nameErr.classList.remove('hidden'); }
        else { nameErr.classList.add('hidden'); }
      }
      const phoneErr = document.getElementById('err-phone');
      if (phoneErr) {
        if (errors.phone) { phoneErr.textContent = errors.phone; phoneErr.classList.remove('hidden'); }
        else { phoneErr.classList.add('hidden'); }
      }
      const addrErr = document.getElementById('err-address');
      if (addrErr) {
        if (errors.writtenAddress) { addrErr.textContent = errors.writtenAddress; addrErr.classList.remove('hidden'); }
        else { addrErr.classList.add('hidden'); }
      }
    });

    cartStore.subscribe((state) => {
      renderHeader(headerRoot);
      if (state.currentStage === 1) renderWelcomeBanner(welcomeRoot);
      else welcomeRoot.innerHTML = '';
      renderStepProgress(progressRoot);
      renderActiveStage(stageRoot, state.currentStage);
      renderStickyBottomBar(stickyBarRoot);
      renderCartBottomSheet(cartDrawerRoot);
      renderOrderReviewModal(reviewModalRoot);
    });
  }

  function renderActiveStage(container, currentStage) {
    if (currentStage === 1) {
      container.innerHTML = `
        <section class="max-w-xl mx-auto px-4 py-3 select-none pb-28">
          <div class="mb-3">
            <h2 class="font-barlow text-2xl font-black text-[#321B12] uppercase tracking-tight">Nuestras Presas Broaster</h2>
            <p class="font-sans text-xs text-[#786B64]">Selecciona tus piezas favoritas preparadas al momento.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4" id="products-grid">
            ${PRODUCTS_CATALOG.map(card => renderProductCard(card)).join('')}
          </div>
        </section>
      `;
      attachProductCardListeners(container);
    } else if (currentStage === 2) {
      renderSauceCustomizer(container);
    } else if (currentStage === 3) {
      renderDeliveryStage(container);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
