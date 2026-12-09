/**
 * COMPONENTE: SEGUNDA ETAPA — PERSONALIZACIÓN DE SALSAS
 * "¡Dale tu toque de sabor! 🥫"
 * Hasta 2 salsas por cada unidad de producto, con opción de copiar a todas las unidades del producto.
 */

import { cartStore } from '../state/cartStore.js';
import { SAUCES_CATALOG, MAX_SAUCES_PER_UNIT, getSauceById } from '../data/sauces.js';
import { getVariantById } from '../data/products.js';
import { Icons } from './Icons.js';

export function renderSauceCustomizer(container) {
  const state = cartStore.getState();
  const items = state.items;
  const errors = state.sauceErrors || {};

  container.innerHTML = `
    <div class="max-w-xl mx-auto px-4 py-2 pb-28">
      
      <!-- Encabezado de la Etapa 2 -->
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

      <!-- Botón para regresar al menú -->
      <div class="mb-4">
        <button 
          id="btn-back-to-menu"
          class="inline-flex items-center gap-1.5 text-xs font-barlow font-bold uppercase tracking-wider text-[#B51226] hover:text-[#910D1E] bg-[#FFF4E8] px-3 py-1.5 rounded-xl border border-[#F28C00]/30 transition-all active:scale-95"
        >
          ${Icons.ChevronLeft("w-4 h-4 text-[#B51226]")}
          <span>← Volver al menú de presas</span>
        </button>
      </div>

      <!-- Lista de Productos y sus Unidades para Personalizar -->
      <div class="space-y-6">
        ${items.map(item => {
          const variant = getVariantById(item.variantId);
          if (!variant) return '';

          return `
            <div class="bg-[#FFFDF9] rounded-2xl p-4 shadow-sm border border-[#F28C00]/20 space-y-4">
              
              <!-- Título del Producto -->
              <div class="flex items-center justify-between border-b border-[#FFF4E8] pb-2">
                <div class="flex items-center gap-2">
                  <span class="text-xl">🍗</span>
                  <div>
                    <h3 class="font-barlow text-lg font-black text-[#321B12] uppercase leading-tight">
                      ${variant.name}
                    </h3>
                    <span class="text-xs text-[#786B64]">
                      ${item.quantity} ${item.quantity === 1 ? 'unidad comprada' : 'unidades compradas'} (${variant.presentation})
                    </span>
                  </div>
                </div>

                <!-- Botón opcional: Copiar salsas a todas las unidades si qty > 1 -->
                ${item.quantity > 1 ? `
                  <button 
                    type="button"
                    class="btn-copy-all text-[11px] font-sans font-bold text-[#F28C00] hover:text-[#B51226] bg-[#FFF4E8] px-2.5 py-1.5 rounded-lg border border-[#F28C00]/30 active:scale-95 transition-all text-right"
                    data-variant-id="${variant.id}"
                    data-source-unit="0"
                    title="Copiar las salsas de la Unidad 1 a todas las demás unidades de este producto"
                  >
                    ⚡ Aplicar a todas
                  </button>
                ` : ''}
              </div>

              <!-- Unidades Individuales -->
              <div class="space-y-4">
                ${Array.from({ length: item.quantity }).map((_, unitIdx) => {
                  const selectedSauces = item.unitSauces?.[unitIdx] || [];
                  const isSinSalsa = selectedSauces.includes('sin-salsa');
                  const errorKey = `${item.variantId}-${unitIdx}`;
                  const hasError = !!errors[errorKey];

                  // Texto de contador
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
                    <div 
                      class="unit-sauce-box rounded-xl p-3 border transition-all ${hasError ? 'border-red-500 bg-red-50/50' : 'border-gray-100 bg-[#FFFDF9]'}"
                      id="unit-box-${item.variantId}-${unitIdx}"
                    >
                      <!-- Encabezado de la Unidad -->
                      <div class="flex items-center justify-between mb-2">
                        <span class="font-barlow font-bold text-sm text-[#321B12] uppercase tracking-wide">
                          ${item.quantity > 1 ? `Unidad ${unitIdx + 1}` : 'Tu presa'}
                        </span>
                        
                        <span class="text-xs ${counterColor} font-sans">
                          ${counterText}
                        </span>
                      </div>

                      ${hasError ? `
                        <p class="text-xs text-red-600 font-medium mb-2 flex items-center gap-1">
                          ⚠️ ${errors[errorKey]}
                        </p>
                      ` : ''}

                      <!-- Opciones de Salsa (7 opciones) -->
                      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        ${SAUCES_CATALOG.map(sauce => {
                          const isSelected = selectedSauces.includes(sauce.id);
                          
                          let btnStyle = 'bg-white border-gray-200 text-[#321B12] hover:border-[#F28C00]/50';
                          if (isSelected) {
                            if (sauce.isNone) {
                              btnStyle = 'bg-[#321B12] text-white border-[#321B12] font-bold shadow-sm';
                            } else {
                              btnStyle = 'bg-[#B51226] text-white border-[#B51226] font-bold shadow-sm ring-1 ring-[#B51226]/30';
                            }
                          }

                          return `
                            <button
                              type="button"
                              class="sauce-btn p-2 rounded-xl border text-left flex items-center justify-between gap-1.5 transition-all active:scale-95 text-xs select-none ${btnStyle}"
                              data-variant-id="${item.variantId}"
                              data-unit-index="${unitIdx}"
                              data-sauce-id="${sauce.id}"
                            >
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

  // Listeners
  const backBtn = container.querySelector('#btn-back-to-menu');
  if (backBtn) {
    backBtn.onclick = () => cartStore.goToStage(1);
  }

  container.querySelectorAll('.sauce-btn').forEach(btn => {
    btn.onclick = () => {
      const vId = btn.getAttribute('data-variant-id');
      const uIdx = parseInt(btn.getAttribute('data-unit-index'), 10);
      const sId = btn.getAttribute('data-sauce-id');
      cartStore.toggleSauceForUnit(vId, uIdx, sId);
    };
  });

  container.querySelectorAll('.btn-copy-all').forEach(btn => {
    btn.onclick = () => {
      const vId = btn.getAttribute('data-variant-id');
      const srcIdx = parseInt(btn.getAttribute('data-source-unit'), 10);
      cartStore.applySaucesToAllUnits(vId, srcIdx);
      window.dispatchEvent(new CustomEvent('lucy-toast', {
        detail: { message: 'Salsas copiadas a todas las unidades de este producto ✨', type: 'success' }
      }));
    };
  });
}
