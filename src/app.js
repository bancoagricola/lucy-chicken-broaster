/**
 * APLICACIÓN PRINCIPAL — LUCY CHICKEN BROASTER
 * Coordinador de ciclo de vida, reactividad del carrito y renderizado de etapas.
 */

import { cartStore } from './state/cartStore.js';
import { PRODUCTS_CATALOG } from './data/products.js';
import { renderHeader } from './components/Header.js';
import { renderWelcomeBanner } from './components/WelcomeBanner.js';
import { renderStepProgress } from './components/StepProgress.js';
import { renderProductCard, attachProductCardListeners } from './components/ProductCard.js';
import { renderSauceCustomizer } from './components/SauceCustomizer.js';
import { renderDeliveryStage } from './components/DeliveryStage.js';
import { renderStickyBottomBar } from './components/StickyBottomBar.js';
import { renderCartBottomSheet } from './components/CartBottomSheet.js';
import { renderOrderReviewModal } from './components/OrderReviewModal.js';
import { initToastSystem } from './components/Toast.js';

export function initApp() {
  const appContainer = document.getElementById('app');
  if (!appContainer) {
    console.error('No se encontró el elemento #app');
    return;
  }

  // Estructura DOM base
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

  // Contenedores
  const toastRoot = document.getElementById('toast-root');
  const headerRoot = document.getElementById('header-root');
  const welcomeRoot = document.getElementById('welcome-root');
  const progressRoot = document.getElementById('progress-root');
  const stageRoot = document.getElementById('stage-root');
  const stickyBarRoot = document.getElementById('sticky-bar-root');
  const cartDrawerRoot = document.getElementById('cart-drawer-root');
  const reviewModalRoot = document.getElementById('review-modal-root');

  // Inicializar sistema de Toast
  initToastSystem(toastRoot);

  // Escuchar errores de validación de entrega para marcarlos visualmente
  window.addEventListener('lucy-delivery-validation-failed', (e) => {
    const errors = e.detail?.errors || {};
    
    const nameErr = document.getElementById('err-name');
    if (nameErr) {
      if (errors.name) {
        nameErr.textContent = errors.name;
        nameErr.classList.remove('hidden');
      } else {
        nameErr.classList.add('hidden');
      }
    }

    const phoneErr = document.getElementById('err-phone');
    if (phoneErr) {
      if (errors.phone) {
        phoneErr.textContent = errors.phone;
        phoneErr.classList.remove('hidden');
      } else {
        phoneErr.classList.add('hidden');
      }
    }

    const addrErr = document.getElementById('err-address');
    if (addrErr) {
      if (errors.writtenAddress) {
        addrErr.textContent = errors.writtenAddress;
        addrErr.classList.remove('hidden');
      } else {
        addrErr.classList.add('hidden');
      }
    }
  });

  // Suscripción al Store Reactivo
  let prevStage = null;
  let prevModalState = false;
  let prevDrawerState = false;

  cartStore.subscribe((state) => {
    // 1. Header (actualiza badge dinámicamente)
    renderHeader(headerRoot);

    // 2. Banner de bienvenida (solo visible en etapa 1)
    if (state.currentStage === 1) {
      renderWelcomeBanner(welcomeRoot);
    } else {
      welcomeRoot.innerHTML = '';
    }

    // 3. Indicador de Progreso
    renderStepProgress(progressRoot);

    // 4. Renderizar la etapa activa
    renderActiveStage(stageRoot, state.currentStage);

    // 5. Barra inferior fija
    renderStickyBottomBar(stickyBarRoot);

    // 6. Bottom Sheet del Carrito
    renderCartBottomSheet(cartDrawerRoot);

    // 7. Modal de Revisión
    renderOrderReviewModal(reviewModalRoot);

    prevStage = state.currentStage;
  });
}

function renderActiveStage(container, currentStage) {
  if (currentStage === 1) {
    // ETAPA 1: Menú Digital — Exactamente 6 tarjetas principales
    container.innerHTML = `
      <section class="max-w-xl mx-auto px-4 py-3 select-none pb-28">
        <div class="mb-3 flex items-center justify-between">
          <div>
            <h2 class="font-barlow text-2xl font-black text-[#321B12] uppercase tracking-tight">
              Nuestras Presas Broaster
            </h2>
            <p class="font-sans text-xs text-[#786B64]">
              Selecciona tus piezas favoritas preparadas al momento.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4" id="products-grid">
          ${PRODUCTS_CATALOG.map(card => renderProductCard(card)).join('')}
        </div>
      </section>
    `;

    attachProductCardListeners(container);
  } else if (currentStage === 2) {
    // ETAPA 2: Personalización de Salsas
    renderSauceCustomizer(container);
  } else if (currentStage === 3) {
    // ETAPA 3: Entrega y Checkout
    renderDeliveryStage(container);
  }
}

// Iniciar aplicación al cargar el DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
