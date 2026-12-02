/**
 * COMPONENTE: HEADER COMPACTO
 * Muestra el logo oficial de LUCY, nombre de la marca y bolsa de compras con badge reactivo.
 */

import { RESTAURANT_CONFIG } from '../config/restaurant.js';
import { Icons } from './Icons.js';
import { cartStore } from '../state/cartStore.js';

export function renderHeader(container) {
  const state = cartStore.getState();
  const badgeCount = state.totalUnits;

  container.innerHTML = `
    <header class="sticky top-0 z-30 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#F28C00]/20 shadow-sm transition-all duration-200">
      <div class="max-w-xl mx-auto px-4 h-16 flex items-center justify-between">
        
        <!-- Logo e Identidad -->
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

        <!-- Botón Carrito / Bolsa de Compras -->
        <button 
          id="btn-open-cart-drawer"
          aria-label="Ver carrito de compras"
          class="relative p-2.5 rounded-full bg-[#FFF4E8] text-[#B51226] border border-[#F28C00]/30 hover:bg-[#FFE8D0] active:scale-90 transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-[#B51226]/40 flex items-center justify-center"
        >
          ${Icons.ShoppingBag("w-6 h-6 text-[#B51226]")}
          
          <!-- Badge contador -->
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

  // Event Listeners
  const cartBtn = container.querySelector('#btn-open-cart-drawer');
  if (cartBtn) {
    cartBtn.onclick = () => {
      cartStore.setCartDrawerOpen(true);
    };
  }

  const brandLogo = container.querySelector('#header-brand-logo');
  if (brandLogo) {
    brandLogo.onclick = () => {
      cartStore.goToStage(1);
    };
  }
}
