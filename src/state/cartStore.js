/**
 * GESTOR DE ESTADO REACTIVO — LUCY CHICKEN BROASTER
 * Maneja el catálogo, carrito, personalización de salsas por unidad y checkout.
 * Implementa persistencia segura en LocalStorage.
 */

import { VARIANTS_MAP, getVariantById } from '../data/products.js';
import { MAX_SAUCES_PER_UNIT } from '../data/sauces.js';
import { generateLocalOrderRef } from '../utils/whatsapp.js';
import { 
  validateCustomerName, 
  validateColombianPhone, 
  validateAddress, 
  validatePaymentMethod 
} from '../utils/validation.js';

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
          // Filtrar items válidos que existan en el catálogo
          savedItems = parsed.filter(item => VARIANTS_MAP[item.variantId] && item.quantity > 0);
        }
      }
    } catch (e) {
      console.warn('Error al cargar carrito de localStorage', e);
    }

    return {
      currentStage: 1, // 1: Menú, 2: Salsas, 3: Entrega
      items: savedItems, // [{ variantId, quantity, unitSauces: string[][] }]
      isCartDrawerOpen: false,
      deliveryType: 'delivery', // 'delivery' | 'pickup'
      customerInfo: {
        name: '',
        phone: '',
        addressMode: 'written', // 'written' | 'whatsapp'
        writtenAddress: '',
        paymentMethod: 'nequi' // 'nequi' | 'efectivo'
      },
      orderRef: generateLocalOrderRef(),
      isReviewModalOpen: false,
      sauceErrors: {} // Errores por unidad si faltan selecciones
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
      try {
        cb(currentState);
      } catch (err) {
        console.error('Error en suscriptor del store:', err);
      }
    });
    this.persist();
  }

  persist() {
    try {
      // Solo persistimos los items del carrito y las salsas elegidas por privacidad
      const dataToSave = this.state.items.map(i => ({
        variantId: i.variantId,
        quantity: i.quantity,
        unitSauces: i.unitSauces
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (e) {
      console.warn('No se pudo guardar en localStorage', e);
    }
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

  // --- ACCIONES DEL CARRITO ---

  getVariantQuantity(variantId) {
    const found = this.state.items.find(i => i.variantId === variantId);
    return found ? found.quantity : 0;
  }

  getItem(variantId) {
    return this.state.items.find(i => i.variantId === variantId) || null;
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

        // Ajustar matriz de salsas por unidad
        if (safeQty > oldQty) {
          // Agregar arrays vacíos para las nuevas unidades
          for (let i = oldQty; i < safeQty; i++) {
            item.unitSauces.push([]);
          }
        } else if (safeQty < oldQty) {
          // Recortar a la nueva cantidad
          item.unitSauces = item.unitSauces.slice(0, safeQty);
        }
      } else {
        // Nuevo item en el carrito
        const unitSauces = [];
        for (let i = 0; i < safeQty; i++) {
          unitSauces.push([]);
        }
        this.state.items.push({
          variantId,
          quantity: safeQty,
          unitSauces
        });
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
    if (current > 0) {
      this.setVariantQuantity(variantId, current - 1);
    }
  }

  removeItem(variantId) {
    this.setVariantQuantity(variantId, 0);
  }

  clearCart() {
    this.state.items = [];
    this.notify();
  }

  // --- NAVEGACIÓN Y ETAPAS ---

  goToStage(stageNumber) {
    if (stageNumber < 1 || stageNumber > 3) return;

    // Validación antes de avanzar
    if (stageNumber > 1 && this.state.items.length === 0) {
      return; // No avanzar con carrito vacío
    }

    if (stageNumber === 3) {
      // Validar que todas las salsas estén seleccionadas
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

  // --- SELECCIÓN DE SALSAS ---

  toggleSauceForUnit(variantId, unitIndex, sauceId) {
    const item = this.state.items.find(i => i.variantId === variantId);
    if (!item || !item.unitSauces[unitIndex]) return;

    const currentSauces = [...item.unitSauces[unitIndex]];
    const isSinSalsa = sauceId === 'sin-salsa';

    if (isSinSalsa) {
      // "Sin salsa" es mutuamente excluyente
      if (currentSauces.includes('sin-salsa')) {
        item.unitSauces[unitIndex] = [];
      } else {
        item.unitSauces[unitIndex] = ['sin-salsa'];
      }
    } else {
      // Si ya estaba marcada "sin-salsa", se desmarca automáticamente
      let updated = currentSauces.filter(s => s !== 'sin-salsa');

      if (updated.includes(sauceId)) {
        // Deseleccionar
        updated = updated.filter(s => s !== sauceId);
      } else {
        // Validar límite máximo de 2 salsas
        if (updated.length >= MAX_SAUCES_PER_UNIT) {
          // Disparar evento para feedback visual
          window.dispatchEvent(new CustomEvent('lucy-sauce-limit-reached', {
            detail: { variantId, unitIndex, max: MAX_SAUCES_PER_UNIT }
          }));
          return;
        }
        updated.push(sauceId);
      }
      item.unitSauces[unitIndex] = updated;
    }

    // Limpiar posibles errores visuales de esta unidad
    const errorKey = `${variantId}-${unitIndex}`;
    if (this.state.sauceErrors[errorKey]) {
      delete this.state.sauceErrors[errorKey];
    }

    this.notify();
  }

  applySaucesToAllUnits(variantId, sourceUnitIndex) {
    const item = this.state.items.find(i => i.variantId === variantId);
    if (!item || !item.unitSauces[sourceUnitIndex]) return;

    const sourceSauces = [...item.unitSauces[sourceUnitIndex]];
    item.unitSauces = item.unitSauces.map(() => [...sourceSauces]);

    // Limpiar errores de este producto
    Object.keys(this.state.sauceErrors).forEach(key => {
      if (key.startsWith(`${variantId}-`)) {
        delete this.state.sauceErrors[key];
      }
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

  // --- ENTREGA Y DATOS DE CHECKOUT ---

  setDeliveryType(type) {
    this.state.deliveryType = type; // 'delivery' | 'pickup'
    this.notify();
  }

  updateCustomerInfo(fields) {
    this.state.customerInfo = {
      ...this.state.customerInfo,
      ...fields
    };
    this.notify();
  }

  validateDeliveryForm() {
    if (this.state.deliveryType === 'pickup') {
      return { isValid: true, errors: {} };
    }

    const errors = {};
    const nameVal = validateCustomerName(this.state.customerInfo.name);
    if (!nameVal.isValid) errors.name = nameVal.error;

    const phoneVal = validateColombianPhone(this.state.customerInfo.phone);
    if (!phoneVal.isValid) errors.phone = phoneVal.error;

    const addrVal = validateAddress(
      this.state.customerInfo.addressMode,
      this.state.customerInfo.writtenAddress
    );
    if (!addrVal.isValid) errors.writtenAddress = addrVal.error;

    const payVal = validatePaymentMethod(this.state.customerInfo.paymentMethod);
    if (!payVal.isValid) errors.paymentMethod = payVal.error;

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  // --- MODAL DE REVISIÓN Y BOTTOM SHEET ---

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

export const cartStore = new CartStore();
