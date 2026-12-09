/**
 * COMPONENTE: CARRITO INTERACTIVO (BOTTOM SHEET)
 * Panel deslizable inferior con desglose completo del pedido,
 * controles de cantidad y acceso rápido al siguiente paso.
 */

import { cartStore } from '../state/cartStore.js';
import { getVariantById } from '../data/products.js';
import { getSauceById } from '../data/sauces.js';
import { formatCOP } from '../utils/currency.js';
import { Icons } from './Icons.js';

export function renderCartBottomSheet(container) {
  const state = cartStore.getState();
  const isOpen = state.isCartDrawerOpen;

  if (!isOpen) {
    container.innerHTML = '';
    return;
  }

  const items = state.items;
  const hasItems = items.length > 0;

  container.innerHTML = `
    <!-- Backdrop oscuro -->
    <div 
      id="cart-drawer-backdrop" 
      class="fixed inset-0 z-50 bg-[#321B12]/60 backdrop-blur-sm transition-opacity duration-300"
    ></div>

    <!-- Panel Bottom Sheet -->
    <div 
      class="fixed inset-x-0 bottom-0 z-50 max-w-lg mx-auto bg-[#FFFDF9] rounded-t-3xl shadow-2xl border-t border-[#F28C00]/30 max-h-[85vh] flex flex-col transform transition-transform duration-300 animate-slide-up"
    >
      <!-- Manija de arrastre visual y cabecera -->
      <div class="p-4 border-b border-[#FFF4E8] flex items-center justify-between select-none">
        <div class="flex items-center gap-2">
          <div class="p-2 rounded-xl bg-[#FFF4E8] text-[#B51226]">
            ${Icons.ShoppingBag("w-5 h-5")}
          </div>
          <div>
            <h3 class="font-barlow text-xl font-black text-[#321B12] uppercase tracking-tight">
              Tu Carrito de Pedido
            </h3>
            <span class="text-xs text-[#786B64]">
              ${state.totalUnits} ${state.totalUnits === 1 ? 'producto seleccionado' : 'productos seleccionados'}
            </span>
          </div>
        </div>

        <button 
          id="btn-close-cart-drawer"
          aria-label="Cerrar carrito"
          class="p-2 rounded-full hover:bg-[#FFF4E8] text-[#786B64] hover:text-[#321B12] transition-colors"
        >
          ${Icons.X("w-5 h-5")}
        </button>
      </div>

      <!-- Lista de Productos en el Carrito -->
      <div class="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-[#FFF4E8]">
        ${!hasItems ? `
          <div class="py-12 text-center flex flex-col items-center justify-center text-[#786B64]">
            <div class="w-16 h-16 rounded-full bg-[#FFF4E8] flex items-center justify-center text-[#B51226] mb-3">
              ${Icons.ShoppingBag("w-8 h-8")}
            </div>
            <p class="font-barlow font-bold text-lg text-[#321B12] uppercase">Tu carrito está vacío</p>
            <p class="text-xs text-[#786B64] mt-1 max-w-xs">
              Agrega deliciosas presas de pollo broaster de nuestro menú para comenzar tu pedido.
            </p>
          </div>
        ` : `
          ${items.map(item => {
            const variant = getVariantById(item.variantId);
            if (!variant) return '';
            const itemTotal = variant.price * item.quantity;

            return `
              <div class="pt-3 first:pt-0 flex items-center justify-between gap-3">
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-2">
                    <span class="font-barlow font-black text-base text-[#321B12] uppercase truncate">
                      ${variant.name}
                    </span>
                    <span class="text-xs text-[#786B64] font-medium">
                      (${variant.presentation})
                    </span>
                  </div>

                  <div class="flex items-center gap-2 mt-0.5">
                    <span class="text-xs text-[#786B64]">
                      ${formatCOP(variant.price)} c/u
                    </span>
                    <span class="text-xs font-bold text-[#B51226]">
                      Total: ${formatCOP(itemTotal)}
                    </span>
                  </div>

                  <!-- Vista previa de salsas si ya existen -->
                  ${item.unitSauces && item.unitSauces.some(u => u.length > 0) ? `
                    <div class="mt-1 flex flex-wrap gap-1">
                      ${item.unitSauces.map((sauces, uIdx) => {
                        if (!sauces.length) return '';
                        const names = sauces.map(sId => getSauceById(sId)?.name || sId).join(', ');
                        return `
                          <span class="text-[10px] bg-[#FFF4E8] text-[#910D1E] px-1.5 py-0.5 rounded border border-[#F28C00]/20">
                            U${uIdx + 1}: ${names}
                          </span>
                        `;
                      }).join('')}
                    </div>
                  ` : ''}
                </div>

                <!-- Controles de cantidad en el carrito -->
                <div class="inline-flex items-center bg-[#FFF4E8] rounded-xl p-1 border border-[#F28C00]/30 gap-1.5 shrink-0">
                  <button 
                    type="button"
                    class="btn-cart-dec w-8 h-8 rounded-lg bg-white text-[#B51226] hover:bg-[#FFE0BE] active:scale-90 flex items-center justify-center transition-all shadow-sm"
                    data-variant-id="${variant.id}"
                    aria-label="Restar una unidad"
                  >
                    ${item.quantity === 1 ? Icons.Trash("w-3.5 h-3.5 text-[#B51226]") : Icons.Minus("w-3.5 h-3.5 text-[#B51226]")}
                  </button>

                  <span class="font-barlow font-black text-base text-[#321B12] min-w-[22px] text-center select-none">
                    ${item.quantity}
                  </span>

                  <button 
                    type="button"
                    class="btn-cart-inc w-8 h-8 rounded-lg bg-[#B51226] text-white hover:bg-[#910D1E] active:scale-90 flex items-center justify-center transition-all shadow-sm"
                    data-variant-id="${variant.id}"
                    aria-label="Aumentar una unidad"
                  >
                    ${Icons.Plus("w-3.5 h-3.5 text-white")}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        `}
      </div>

      <!-- Pie del Bottom Sheet: Total y Botón de Acción -->
      ${hasItems ? `
        <div class="p-4 bg-[#FFFDF9] border-t border-[#FFF4E8] shadow-inner select-none pb-[calc(1rem+env(safe-area-inset-bottom,0px))]">
          <div class="flex items-center justify-between mb-3">
            <span class="font-barlow font-bold text-base uppercase text-[#786B64]">
              Subtotal de productos:
            </span>
            <span class="font-barlow font-black text-2xl text-[#B51226]">
              ${formatCOP(state.subtotal, true)}
            </span>
          </div>

          <button 
            id="btn-cart-proceed"
            class="w-full py-3.5 rounded-2xl bg-[#B51226] hover:bg-[#910D1E] active:scale-98 text-white font-barlow font-black text-lg uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all"
          >
            <span>Continuar con salsas</span>
            ${Icons.ChevronRight("w-5 h-5 text-white")}
          </button>
        </div>
      ` : ''}
    </div>
  `;

  // Listeners
  const backdrop = container.querySelector('#cart-drawer-backdrop');
  if (backdrop) {
    backdrop.onclick = () => cartStore.setCartDrawerOpen(false);
  }

  const closeBtn = container.querySelector('#btn-close-cart-drawer');
  if (closeBtn) {
    closeBtn.onclick = () => cartStore.setCartDrawerOpen(false);
  }

  const proceedBtn = container.querySelector('#btn-cart-proceed');
  if (proceedBtn) {
    proceedBtn.onclick = () => {
      cartStore.setCartDrawerOpen(false);
      cartStore.goToStage(2);
    };
  }

  container.querySelectorAll('.btn-cart-inc').forEach(btn => {
    btn.onclick = () => {
      const vId = btn.getAttribute('data-variant-id');
      cartStore.incrementItem(vId);
    };
  });

  container.querySelectorAll('.btn-cart-dec').forEach(btn => {
    btn.onclick = () => {
      const vId = btn.getAttribute('data-variant-id');
      cartStore.decrementItem(vId);
    };
  });
}
