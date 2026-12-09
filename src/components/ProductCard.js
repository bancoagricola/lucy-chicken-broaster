/**
 * COMPONENTE: TARJETA DE PRODUCTO
 * Renderiza una tarjeta de producto (individual o multi-presentación).
 * Controles de cantidad independientes táctiles (+ / -).
 */

import { formatCOP } from '../utils/currency.js';
import { cartStore } from '../state/cartStore.js';
import { Icons } from './Icons.js';

export function renderProductCard(card) {
  const isMulti = card.hasMultipleVariants;
  
  // Calcular si hay unidades seleccionadas de esta tarjeta
  const totalCardUnits = card.variants.reduce((sum, v) => {
    return sum + cartStore.getVariantQuantity(v.id);
  }, 0);

  const isCardActive = totalCardUnits > 0;

  return `
    <article 
      class="product-card group relative bg-[#FFFDF9] rounded-2xl overflow-hidden shadow-sm hover:shadow-md border-2 transition-all duration-200 flex flex-col justify-between ${isCardActive ? 'border-[#B51226] ring-2 ring-[#B51226]/10 shadow-md' : 'border-transparent'}"
      data-card-id="${card.cardId}"
    >
      <!-- Encabezado / Imagen del Producto -->
      <div class="relative w-full aspect-[4/3] bg-[#FFF4E8] overflow-hidden flex items-center justify-center select-none">
        <!-- Imagen con fallback elegante a ilustración vectorial -->
        <img 
          src="${card.variants[0].image}" 
          alt="${card.name} - LUCY Chicken Broaster"
          loading="lazy"
          class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onerror="if(this.src !== '${card.variants[0].svgImage}') { this.src = '${card.variants[0].svgImage}'; }"
        />

        <!-- Badge de categoría o estado activo -->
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

      <!-- Contenido y Variantes -->
      <div class="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
        <div>
          <h2 class="font-barlow text-xl sm:text-2xl font-black text-[#321B12] uppercase tracking-tight leading-tight">
            ${card.name}
          </h2>
          <p class="font-sans text-xs text-[#786B64] mt-1 line-clamp-2">
            ${card.description}
          </p>
        </div>

        <!-- Sección de Variantes y Controles -->
        <div class="mt-3 space-y-2.5 pt-2 border-t border-[#FFF4E8]">
          ${card.variants.map(variant => {
            const qty = cartStore.getVariantQuantity(variant.id);
            const isVariantSelected = qty > 0;

            return `
              <div 
                class="variant-row p-2 sm:p-2.5 rounded-xl border transition-all ${isVariantSelected ? 'bg-[#FFF4E8] border-[#F28C00]/40' : 'bg-white border-gray-100'}"
                data-variant-id="${variant.id}"
              >
                <!-- Información de la variante -->
                <div class="flex items-center justify-between gap-2 mb-2">
                  <div class="flex flex-col">
                    <span class="font-barlow font-bold text-sm sm:text-base text-[#321B12] leading-snug">
                      ${variant.presentation}
                    </span>
                    <span class="font-barlow font-black text-base sm:text-lg text-[#B51226]">
                      ${formatCOP(variant.price)}
                    </span>
                  </div>

                  ${variant.badge ? `
                    <span class="text-[10px] font-semibold text-[#F28C00] bg-[#FFF4E8] px-1.5 py-0.5 rounded border border-[#F28C00]/30">
                      ${variant.badge}
                    </span>
                  ` : ''}
                </div>

                <!-- Controles táctiles de cantidad -->
                <div class="flex items-center justify-end">
                  ${qty === 0 ? `
                    <button 
                      type="button"
                      class="btn-add-initial w-full sm:w-auto px-4 py-2 rounded-xl bg-[#B51226] hover:bg-[#910D1E] active:scale-95 text-white font-barlow font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-sm transition-all"
                      data-action="increment"
                      data-variant-id="${variant.id}"
                    >
                      ${Icons.Plus("w-4 h-4 text-white")}
                      <span>Agregar</span>
                    </button>
                  ` : `
                    <div class="inline-flex items-center bg-white border border-[#F28C00]/40 rounded-xl p-1 shadow-sm gap-2">
                      <button 
                        type="button"
                        aria-label="Disminuir cantidad"
                        class="btn-qty w-9 h-9 rounded-lg bg-[#FFF4E8] text-[#B51226] hover:bg-[#FFE0BE] active:scale-90 flex items-center justify-center transition-all focus:outline-none"
                        data-action="decrement"
                        data-variant-id="${variant.id}"
                      >
                        ${qty === 1 ? Icons.Trash("w-4 h-4 text-[#B51226]") : Icons.Minus("w-4 h-4 text-[#B51226]")}
                      </button>

                      <span class="font-barlow font-black text-lg text-[#321B12] min-w-[28px] text-center select-none">
                        ${qty}
                      </span>

                      <button 
                        type="button"
                        aria-label="Aumentar cantidad"
                        class="btn-qty w-9 h-9 rounded-lg bg-[#B51226] text-white hover:bg-[#910D1E] active:scale-90 flex items-center justify-center transition-all focus:outline-none shadow-sm"
                        data-action="increment"
                        data-variant-id="${variant.id}"
                      >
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

/**
 * Vincula los event listeners para las tarjetas de productos
 */
export function attachProductCardListeners(container) {
  container.querySelectorAll('[data-action="increment"]').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const variantId = btn.getAttribute('data-variant-id');
      cartStore.incrementItem(variantId);
    };
  });

  container.querySelectorAll('[data-action="decrement"]').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const variantId = btn.getAttribute('data-variant-id');
      cartStore.decrementItem(variantId);
    };
  });
}
