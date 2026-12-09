/**
 * COMPONENTE: BARRA INFERIOR FIJA (STICKY BOTTOM BAR)
 * Muestra el total acumulado y el botón de acción principal para avanzar de etapa.
 * Soporta safe-area-inset-bottom para dispositivos móviles con notch o barras de navegación.
 */

import { cartStore } from '../state/cartStore.js';
import { formatCOP } from '../utils/currency.js';
import { Icons } from './Icons.js';

export function renderStickyBottomBar(container) {
  const state = cartStore.getState();
  const stage = state.currentStage;
  const hasItems = state.hasItems;

  let btnText = 'SIGUIENTE';
  let btnIcon = Icons.ChevronRight("w-5 h-5");
  let isDisabled = !hasItems;

  if (stage === 1) {
    btnText = 'SIGUIENTE';
  } else if (stage === 2) {
    btnText = 'CONTINUAR';
  } else if (stage === 3) {
    btnText = 'REVISAR PEDIDO';
    btnIcon = Icons.WhatsApp("w-5 h-5");
  }

  container.innerHTML = `
    <div class="fixed bottom-0 inset-x-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-t border-[#F28C00]/30 shadow-2xl transition-all duration-300 pb-[env(safe-area-inset-bottom,0px)]">
      <div class="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        
        <!-- Total de tu pedido -->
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

        <!-- Botón de Acción Principal -->
        <button 
          id="btn-sticky-action"
          ${isDisabled ? 'disabled' : ''}
          class="flex-1 sm:flex-initial sm:min-w-[200px] py-3.5 px-6 rounded-2xl font-barlow font-black text-lg uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 select-none ${
            isDisabled 
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' 
              : 'bg-[#B51226] hover:bg-[#910D1E] text-white shadow-[#B51226]/30 ring-2 ring-[#B51226]/20'
          }"
        >
          <span>${btnText}</span>
          ${btnIcon}
        </button>

      </div>
    </div>
  `;

  // Listeners
  const actionBtn = container.querySelector('#btn-sticky-action');
  if (actionBtn && !isDisabled) {
    actionBtn.onclick = () => {
      if (stage === 1) {
        cartStore.goToStage(2);
      } else if (stage === 2) {
        const advanced = cartStore.goToStage(3);
        if (!advanced) {
          // Si falló la validación de salsas, mostrar feedback y scrollear al error
          window.dispatchEvent(new CustomEvent('lucy-toast', {
            detail: { message: 'Por favor elige las salsas de cada presa antes de continuar 🥫', type: 'warning' }
          }));
        }
      } else if (stage === 3) {
        // Validar formulario de entrega antes de abrir revisión
        const validation = cartStore.validateDeliveryForm();
        if (!validation.isValid) {
          window.dispatchEvent(new CustomEvent('lucy-delivery-validation-failed', {
            detail: { errors: validation.errors }
          }));
          window.dispatchEvent(new CustomEvent('lucy-toast', {
            detail: { message: 'Completa los datos requeridos para tu entrega 🛵', type: 'warning' }
          }));
          return;
        }
        cartStore.setReviewModalOpen(true);
      }
    };
  }

  const summaryTrigger = container.querySelector('#bottom-bar-summary-trigger');
  if (summaryTrigger) {
    summaryTrigger.onclick = () => {
      cartStore.setCartDrawerOpen(true);
    };
  }
}
