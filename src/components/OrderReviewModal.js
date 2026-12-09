/**
 * COMPONENTE: MODAL DE REVISIÓN FINAL Y CHECKOUT DE WHATSAPP
 * Permite revisar todos los detalles antes de abrir la conversación oficial de LUCY.
 * Incluye fallback para copiar el mensaje al portapapeles si WhatsApp no abre automáticamente.
 */

import { cartStore } from '../state/cartStore.js';
import { getVariantById } from '../data/products.js';
import { getSauceById } from '../data/sauces.js';
import { formatCOP } from '../utils/currency.js';
import { generateWhatsAppLink } from '../utils/whatsapp.js';
import { RESTAURANT_CONFIG } from '../config/restaurant.js';
import { Icons } from './Icons.js';

export function renderOrderReviewModal(container) {
  const state = cartStore.getState();
  if (!state.isReviewModalOpen) {
    container.innerHTML = '';
    return;
  }

  const orderData = cartStore.getOrderData();
  const { url, rawMessage, cleanPhone } = generateWhatsAppLink(orderData);

  container.innerHTML = `
    <!-- Backdrop oscuro -->
    <div 
      id="review-modal-backdrop" 
      class="fixed inset-0 z-50 bg-[#321B12]/75 backdrop-blur-sm transition-opacity"
    ></div>

    <!-- Contenedor del Modal -->
    <div class="fixed inset-x-0 bottom-0 sm:inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
      <div 
        class="pointer-events-auto w-full max-w-lg bg-[#FFFDF9] rounded-t-3xl sm:rounded-3xl shadow-2xl border-t sm:border border-[#F28C00]/30 max-h-[90vh] flex flex-col overflow-hidden animate-slide-up"
      >
        <!-- Encabezado del Modal -->
        <div class="p-4 border-b border-[#FFF4E8] bg-[#FFF4E8]/50 flex items-center justify-between select-none">
          <div class="flex items-center gap-2">
            <div class="p-2 rounded-xl bg-[#B51226] text-white">
              ${Icons.WhatsApp("w-5 h-5")}
            </div>
            <div>
              <h3 class="font-barlow text-xl font-black text-[#321B12] uppercase tracking-tight leading-none">
                Revisa tu pedido
              </h3>
              <span class="text-xs text-[#786B64] font-medium">
                Ref: #${orderData.orderRef} • Casi listo para enviar
              </span>
            </div>
          </div>

          <button 
            id="btn-close-review-modal"
            class="p-2 rounded-full hover:bg-white text-[#786B64] hover:text-[#321B12] transition-colors"
            aria-label="Cerrar revisión"
          >
            ${Icons.X("w-5 h-5")}
          </button>
        </div>

        <!-- Cuerpo del Resumen con Scroll -->
        <div class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs sm:text-sm text-[#321B12]">
          
          <!-- Sección de Productos y Salsas -->
          <div class="bg-white p-3.5 rounded-2xl border border-gray-100 shadow-sm space-y-2.5">
            <div class="flex items-center justify-between border-b border-gray-100 pb-2">
              <span class="font-barlow font-bold text-sm uppercase text-[#786B64]">
                Productos seleccionados (${orderData.totalUnits})
              </span>
              <button 
                id="btn-edit-items" 
                class="text-xs font-barlow font-bold text-[#B51226] hover:underline uppercase"
              >
                Editar menú
              </button>
            </div>

            <div class="space-y-3 divide-y divide-gray-50">
              ${orderData.items.map(item => {
                const variant = getVariantById(item.variantId);
                if (!variant) return '';
                const itemTotal = variant.price * item.quantity;

                return `
                  <div class="pt-2 first:pt-0">
                    <div class="flex items-center justify-between">
                      <span class="font-barlow font-bold text-sm text-[#321B12]">
                        ${item.quantity}x ${variant.name} (${variant.presentation})
                      </span>
                      <span class="font-barlow font-black text-sm text-[#B51226]">
                        ${formatCOP(itemTotal)}
                      </span>
                    </div>

                    <!-- Detalle de salsas por unidad -->
                    <div class="mt-1 pl-2 border-l-2 border-[#F28C00]/40 space-y-0.5 text-xs text-[#786B64]">
                      ${item.unitSauces?.map((sauces, idx) => {
                        let text = 'Sin salsa';
                        if (sauces && sauces.length > 0 && !sauces.includes('sin-salsa')) {
                          text = sauces.map(s => getSauceById(s)?.name || s).join(' y ');
                        }
                        return `
                          <div>
                            <span class="font-medium text-[#321B12]">${item.quantity > 1 ? `Unidad ${idx + 1}:` : 'Salsas:'}</span> ${text}
                          </div>
                        `;
                      }).join('')}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Sección de Entrega y Datos del Cliente -->
          <div class="bg-white p-3.5 rounded-2xl border border-gray-100 shadow-sm space-y-2">
            <div class="flex items-center justify-between border-b border-gray-100 pb-2">
              <span class="font-barlow font-bold text-sm uppercase text-[#786B64]">
                Detalles de Entrega
              </span>
              <button 
                id="btn-edit-delivery" 
                class="text-xs font-barlow font-bold text-[#B51226] hover:underline uppercase"
              >
                Cambiar
              </button>
            </div>

            <div class="space-y-1.5 text-xs">
              <div class="flex justify-between">
                <span class="text-[#786B64]">Método:</span>
                <span class="font-bold text-[#321B12]">${orderData.deliveryType === 'delivery' ? '🛵 Por domiciliario' : '🏬 Lo recogeré'}</span>
              </div>

              ${orderData.deliveryType === 'delivery' ? `
                <div class="flex justify-between">
                  <span class="text-[#786B64]">Nombre:</span>
                  <span class="font-bold text-[#321B12]">${orderData.customerInfo.name}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-[#786B64]">Contacto:</span>
                  <span class="font-bold text-[#321B12]">+57 ${orderData.customerInfo.phoneFormatted || orderData.customerInfo.phone}</span>
                </div>
                <div class="flex justify-between items-start gap-2">
                  <span class="text-[#786B64] shrink-0">Dirección:</span>
                  <span class="font-medium text-[#321B12] text-right">
                    ${orderData.customerInfo.addressMode === 'written' 
                      ? orderData.customerInfo.writtenAddress 
                      : '💬 Se enviará por chat de WhatsApp'}
                  </span>
                </div>
                <div class="flex justify-between">
                  <span class="text-[#786B64]">Pago:</span>
                  <span class="font-bold text-[#B51226] uppercase">${orderData.customerInfo.paymentMethod}</span>
                </div>
              ` : `
                <div class="text-[#786B64] text-xs">
                  Recogida en sede. Te enviaremos confirmación de tiempo por chat.
                </div>
              `}
            </div>
          </div>

          <!-- Totales y Costos -->
          <div class="bg-[#FFF4E8] p-3.5 rounded-2xl border border-[#F28C00]/30 space-y-1.5">
            <div class="flex justify-between items-center">
              <span class="font-barlow font-bold text-sm uppercase text-[#321B12]">
                Subtotal de productos:
              </span>
              <span class="font-barlow font-black text-xl text-[#B51226]">
                ${formatCOP(orderData.subtotal, true)}
              </span>
            </div>

            <div class="flex justify-between items-center text-xs text-[#786B64]">
              <span>Costo de domicilio:</span>
              <span class="font-semibold text-[#F28C00]">
                ${orderData.deliveryType === 'delivery' ? 'Pendiente por confirmar' : '$0 COP'}
              </span>
            </div>
          </div>

          <!-- Mensaje Informativo de WhatsApp -->
          <div class="p-3 bg-green-50 rounded-xl border border-green-200 text-xs text-green-900 space-y-1">
            <div class="flex items-center gap-1.5 font-bold">
              <span>💬</span>
              <span>¿Cómo funciona el envío?</span>
            </div>
            <p class="leading-relaxed">
              Al tocar el botón se abrirá WhatsApp con el mensaje completo del pedido precargado. 
              <strong>Tú solo debes presionar "Enviar" en WhatsApp</strong> para que el equipo de LUCY lo reciba y lo confirme.
            </p>
          </div>

        </div>

        <!-- Pie de Acciones del Modal -->
        <div class="p-4 bg-[#FFFDF9] border-t border-[#FFF4E8] space-y-2 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] select-none">
          
          <!-- Botón Principal: Abrir WhatsApp -->
          <a 
            href="${url}"
            target="_blank"
            rel="noopener noreferrer"
            id="btn-confirm-whatsapp"
            class="w-full py-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] active:scale-98 text-white font-barlow font-black text-lg uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-green-600/30 transition-all text-center"
          >
            ${Icons.WhatsApp("w-6 h-6 text-white")}
            <span>Enviar pedido por WhatsApp</span>
          </a>

          <!-- Botones Secundarios: Copiar mensaje y Editar -->
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button 
              type="button"
              id="btn-copy-order-msg"
              class="py-2.5 px-3 rounded-xl bg-[#FFF4E8] text-[#321B12] hover:bg-[#FFE0BE] text-xs font-barlow font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-[#F28C00]/30 transition-all active:scale-95"
            >
              ${Icons.Copy("w-4 h-4 text-[#B51226]")}
              <span>Copiar mensaje</span>
            </button>

            <button 
              type="button"
              id="btn-return-edit"
              class="py-2.5 px-3 rounded-xl bg-white text-[#786B64] hover:text-[#321B12] text-xs font-barlow font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 border border-gray-200 transition-all active:scale-95"
            >
              <span>Editar pedido</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  `;

  // --- LISTENERS ---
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

  // Copiar mensaje al portapapeles
  const copyBtn = container.querySelector('#btn-copy-order-msg');
  if (copyBtn) {
    copyBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(rawMessage);
        window.dispatchEvent(new CustomEvent('lucy-toast', {
          detail: { message: '¡Mensaje copiado al portapapeles! Listo para pegar en WhatsApp 📋', type: 'success' }
        }));
      } catch (err) {
        // Fallback clásico
        const textarea = document.createElement('textarea');
        textarea.value = rawMessage;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        window.dispatchEvent(new CustomEvent('lucy-toast', {
          detail: { message: '¡Mensaje copiado al portapapeles! 📋', type: 'success' }
        }));
      }
    };
  }

  const confirmBtn = container.querySelector('#btn-confirm-whatsapp');
  if (confirmBtn) {
    confirmBtn.onclick = () => {
      window.dispatchEvent(new CustomEvent('lucy-toast', {
        detail: { message: 'Abriendo WhatsApp con tu pedido precargado... 🍗', type: 'info' }
      }));
    };
  }
}
