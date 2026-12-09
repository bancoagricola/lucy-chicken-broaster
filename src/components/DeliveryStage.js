/**
 * COMPONENTE: TERCERA ETAPA — OPCIONES DE ENTREGA Y FORMULARIO
 * "¿Cómo quieres tu pedido?"
 * Tarjetas de "Lo recogeré" vs "Por domiciliario".
 * Formulario validado con selector de dirección y métodos de pago (Nequi / Efectivo).
 */

import { cartStore } from '../state/cartStore.js';
import { RESTAURANT_CONFIG } from '../config/restaurant.js';
import { formatCOP } from '../utils/currency.js';
import { Icons } from './Icons.js';

export function renderDeliveryStage(container) {
  const state = cartStore.getState();
  const deliveryType = state.deliveryType; // 'delivery' | 'pickup'
  const info = state.customerInfo;

  container.innerHTML = `
    <div class="max-w-xl mx-auto px-4 py-2 pb-28">
      
      <!-- Encabezado Etapa 3 -->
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

      <!-- Botón para regresar a las salsas -->
      <div class="mb-4">
        <button 
          id="btn-back-to-sauces"
          class="inline-flex items-center gap-1.5 text-xs font-barlow font-bold uppercase tracking-wider text-[#B51226] hover:text-[#910D1E] bg-[#FFF4E8] px-3 py-1.5 rounded-xl border border-[#F28C00]/30 transition-all active:scale-95"
        >
          ${Icons.ChevronLeft("w-4 h-4 text-[#B51226]")}
          <span>← Volver a personalizar salsas</span>
        </button>
      </div>

      <!-- Tarjetas de Selección de Tipo de Entrega -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 select-none">
        
        <!-- Opción: Por Domiciliario -->
        <div 
          class="delivery-card p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
            deliveryType === 'delivery' 
              ? 'bg-[#FFFDF9] border-[#B51226] ring-2 ring-[#B51226]/10 shadow-md' 
              : 'bg-white border-gray-200 hover:border-[#F28C00]/40 shadow-sm opacity-80'
          }"
          data-type="delivery"
        >
          <div class="flex items-start gap-3">
            <div class="p-3 rounded-2xl ${deliveryType === 'delivery' ? 'bg-[#B51226] text-white' : 'bg-[#FFF4E8] text-[#B51226]'} transition-colors">
              ${Icons.Bike("w-6 h-6")}
            </div>
            <div>
              <div class="flex items-center gap-1.5">
                <h3 class="font-barlow text-lg font-black text-[#321B12] uppercase">
                  Por domiciliario
                </h3>
                ${deliveryType === 'delivery' ? Icons.Check("w-4 h-4 text-[#B51226]") : ''}
              </div>
              <p class="font-sans text-xs text-[#786B64] mt-1 leading-snug">
                Recibe tu pedido en la dirección que nos indiques.
              </p>
            </div>
          </div>
          <span class="mt-3 text-[11px] font-semibold text-[#F28C00] bg-[#FFF4E8] px-2 py-0.5 rounded-md w-fit">
            Tarifa confirmada por WhatsApp
          </span>
        </div>

        <!-- Opción: Lo Recogeré -->
        <div 
          class="delivery-card p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
            deliveryType === 'pickup' 
              ? 'bg-[#FFFDF9] border-[#B51226] ring-2 ring-[#B51226]/10 shadow-md' 
              : 'bg-white border-gray-200 hover:border-[#F28C00]/40 shadow-sm opacity-80'
          }"
          data-type="pickup"
        >
          <div class="flex items-start gap-3">
            <div class="p-3 rounded-2xl ${deliveryType === 'pickup' ? 'bg-[#B51226] text-white' : 'bg-[#FFF4E8] text-[#B51226]'} transition-colors">
              ${Icons.Store("w-6 h-6")}
            </div>
            <div>
              <div class="flex items-center gap-1.5">
                <h3 class="font-barlow text-lg font-black text-[#321B12] uppercase">
                  Lo recogeré
                </h3>
                ${deliveryType === 'pickup' ? Icons.Check("w-4 h-4 text-[#B51226]") : ''}
              </div>
              <p class="font-sans text-xs text-[#786B64] mt-1 leading-snug">
                Recoge tu pedido directamente en LUCY Chicken Broaster.
              </p>
            </div>
          </div>
          <span class="mt-3 text-[11px] font-semibold text-[#321B12] bg-[#FFF4E8] px-2 py-0.5 rounded-md w-fit">
            Sin costo de envío
          </span>
        </div>

      </div>

      <!-- CONTENIDO CONDICIONAL SEGÚN LA OPCIÓN -->
      ${deliveryType === 'pickup' ? `
        <!-- VISTA DE RECOGIDA: Sin formulario obligatorio -->
        <div class="bg-[#FFFDF9] rounded-2xl p-5 shadow-sm border border-[#F28C00]/20 space-y-4">
          <div class="flex items-center gap-3 text-[#B51226]">
            ${Icons.Store("w-6 h-6 text-[#B51226]")}
            <div>
              <h4 class="font-barlow text-lg font-black text-[#321B12] uppercase leading-tight">
                Listo para recoger en el restaurante
              </h4>
              <p class="text-xs text-[#786B64]">
                No requieres ingresar dirección de domicilio.
              </p>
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

          <div class="p-3 rounded-xl bg-white border border-gray-100 text-xs text-[#786B64] space-y-1">
            <div class="flex justify-between">
              <span>Total de productos:</span>
              <span class="font-bold text-[#B51226]">${formatCOP(state.subtotal, true)}</span>
            </div>
            <div class="flex justify-between">
              <span>Costo de envío:</span>
              <span class="font-bold text-green-700">$0 (Para recoger)</span>
            </div>
          </div>
        </div>
      ` : `
        <!-- VISTA DE DOMICILIO: Formulario Completo -->
        <form id="delivery-form" class="space-y-4" novalidate onsubmit="return false;">
          
          <div class="bg-[#FFFDF9] rounded-2xl p-4 sm:p-5 shadow-sm border border-[#F28C00]/20 space-y-4">
            <h4 class="font-barlow text-lg font-black text-[#321B12] uppercase tracking-wide border-b border-[#FFF4E8] pb-2 flex items-center gap-2">
              ${Icons.User("w-5 h-5 text-[#B51226]")}
              <span>Datos del cliente</span>
            </h4>

            <!-- CAMPO 1: Nombre -->
            <div>
              <label for="input-customer-name" class="block font-barlow font-bold text-xs uppercase tracking-wider text-[#321B12] mb-1">
                ¿Cuál es tu nombre? <span class="text-red-600">*</span>
              </label>
              <input 
                type="text" 
                id="input-customer-name"
                name="name"
                value="${info.name || ''}"
                placeholder="Escribe tu nombre"
                required
                class="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#B51226] focus:ring-2 focus:ring-[#B51226]/20 bg-white text-sm text-[#321B12] outline-none transition-all placeholder:text-gray-400"
              />
              <p id="err-name" class="text-xs text-red-600 font-medium mt-1 hidden"></p>
            </div>

            <!-- CAMPO 2: Teléfono móvil -->
            <div>
              <label for="input-customer-phone" class="block font-barlow font-bold text-xs uppercase tracking-wider text-[#321B12] mb-1">
                Número de contacto <span class="text-red-600">*</span>
              </label>
              <div class="relative">
                <span class="absolute left-3.5 top-3.5 text-sm font-bold text-[#786B64] select-none">
                  🇨🇴 +57
                </span>
                <input 
                  type="tel" 
                  id="input-customer-phone"
                  name="phone"
                  value="${info.phone || ''}"
                  placeholder="300 123 4567"
                  pattern="[0-9]*"
                  inputmode="numeric"
                  required
                  class="w-full pl-20 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#B51226] focus:ring-2 focus:ring-[#B51226]/20 bg-white text-sm text-[#321B12] outline-none transition-all placeholder:text-gray-400 font-medium"
                />
              </div>
              <p id="err-phone" class="text-xs text-red-600 font-medium mt-1 hidden"></p>
              <p class="text-[11px] text-[#786B64] mt-1">
                10 dígitos de celular colombiano para coordinar la entrega.
              </p>
            </div>

          </div>

          <!-- CAMPO 3: Dirección de Entrega -->
          <div class="bg-[#FFFDF9] rounded-2xl p-4 sm:p-5 shadow-sm border border-[#F28C00]/20 space-y-4">
            <h4 class="font-barlow text-lg font-black text-[#321B12] uppercase tracking-wide border-b border-[#FFF4E8] pb-2 flex items-center gap-2">
              ${Icons.MapPin("w-5 h-5 text-[#B51226]")}
              <span>Dirección de entrega</span>
            </h4>

            <div class="space-y-2">
              <label class="block font-sans text-xs font-semibold text-[#786B64]">
                ¿Cómo deseas compartir tu dirección?
              </label>

              <div class="grid grid-cols-2 gap-2 select-none">
                <button
                  type="button"
                  class="addr-mode-btn p-3 rounded-xl border text-xs font-barlow font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
                    info.addressMode === 'written' 
                      ? 'bg-[#B51226] text-white border-[#B51226] shadow-sm' 
                      : 'bg-white text-[#321B12] border-gray-200 hover:border-[#F28C00]'
                  }"
                  data-mode="written"
                >
                  <span>✍️ La escribiré</span>
                </button>

                <button
                  type="button"
                  class="addr-mode-btn p-3 rounded-xl border text-xs font-barlow font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all active:scale-95 ${
                    info.addressMode === 'whatsapp' 
                      ? 'bg-[#B51226] text-white border-[#B51226] shadow-sm' 
                      : 'bg-white text-[#321B12] border-gray-200 hover:border-[#F28C00]'
                  }"
                  data-mode="whatsapp"
                >
                  <span>💬 Por WhatsApp</span>
                </button>
              </div>
            </div>

            <!-- Si selecciona "La escribiré" -->
            ${info.addressMode === 'written' ? `
              <div class="space-y-1">
                <label for="input-written-address" class="block font-barlow font-bold text-xs uppercase tracking-wider text-[#321B12]">
                  Dirección completa <span class="text-red-600">*</span>
                </label>
                <textarea 
                  id="input-written-address"
                  name="writtenAddress"
                  rows="3"
                  placeholder="Escribe tu dirección, barrio y referencias para encontrar el lugar"
                  class="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#B51226] focus:ring-2 focus:ring-[#B51226]/20 bg-white text-sm text-[#321B12] outline-none transition-all placeholder:text-gray-400"
                >${info.writtenAddress || ''}</textarea>
                <p id="err-address" class="text-xs text-red-600 font-medium hidden"></p>
                <p class="text-[11px] text-[#786B64]">
                  Agrega información que facilite encontrar tu domicilio (número de apto, conjunto, etc.).
                </p>
              </div>
            ` : `
              <div class="p-3.5 rounded-xl bg-[#FFF4E8] border border-[#F28C00]/30 text-xs text-[#786B64] flex items-center gap-2">
                <span>📍</span>
                <span>Al abrir el chat podrás enviar tu ubicación en tiempo real o escribir la dirección directamente al restaurante.</span>
              </div>
            `}

          </div>

          <!-- CAMPO 4: Método de Pago -->
          <div class="bg-[#FFFDF9] rounded-2xl p-4 sm:p-5 shadow-sm border border-[#F28C00]/20 space-y-4">
            <h4 class="font-barlow text-lg font-black text-[#321B12] uppercase tracking-wide border-b border-[#FFF4E8] pb-2 flex items-center gap-2">
              ${Icons.CreditCard("w-5 h-5 text-[#B51226]")}
              <span>Método de pago</span>
            </h4>

            <div class="grid grid-cols-2 gap-3 select-none">
              
              <!-- Nequi -->
              <button
                type="button"
                class="pay-btn p-3.5 rounded-xl border-2 text-left flex flex-col justify-between transition-all active:scale-95 ${
                  info.paymentMethod === 'nequi' 
                    ? 'bg-[#FFF4E8] border-[#B51226] ring-1 ring-[#B51226]/30 shadow-sm' 
                    : 'bg-white border-gray-200 hover:border-[#F28C00]/40'
                }"
                data-method="nequi"
              >
                <div class="flex items-center justify-between w-full">
                  <span class="font-barlow font-black text-lg text-[#321B12] uppercase tracking-wide">
                    NEQUI
                  </span>
                  ${info.paymentMethod === 'nequi' ? Icons.Check("w-4 h-4 text-[#B51226]") : ''}
                </div>
                <span class="text-[11px] text-[#786B64] mt-1 font-medium">
                  Transferencia digital
                </span>
              </button>

              <!-- Efectivo -->
              <button
                type="button"
                class="pay-btn p-3.5 rounded-xl border-2 text-left flex flex-col justify-between transition-all active:scale-95 ${
                  info.paymentMethod === 'efectivo' 
                    ? 'bg-[#FFF4E8] border-[#B51226] ring-1 ring-[#B51226]/30 shadow-sm' 
                    : 'bg-white border-gray-200 hover:border-[#F28C00]/40'
                }"
                data-method="efectivo"
              >
                <div class="flex items-center justify-between w-full">
                  <span class="font-barlow font-black text-lg text-[#321B12] uppercase tracking-wide">
                    EFECTIVO
                  </span>
                  ${info.paymentMethod === 'efectivo' ? Icons.Check("w-4 h-4 text-[#B51226]") : ''}
                </div>
                <span class="text-[11px] text-[#786B64] mt-1 font-medium">
                  Pago contra entrega
                </span>
              </button>

            </div>

            ${info.paymentMethod === 'nequi' && RESTAURANT_CONFIG.nequiNumber ? `
              <div class="p-3 bg-[#FFF4E8] rounded-xl border border-[#F28C00]/30 text-xs">
                <span class="font-bold text-[#321B12] block">📲 Nequi de LUCY:</span>
                <span class="text-[#B51226] font-mono font-bold text-sm">${RESTAURANT_CONFIG.nequiNumber}</span>
                <span class="block text-[11px] text-[#786B64] mt-0.5">${RESTAURANT_CONFIG.nequiAccountName}</span>
              </div>
            ` : ''}

            <!-- Aviso de Tarifa de Domicilio (Sección 11) -->
            <div class="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <span class="text-base shrink-0">🚚</span>
              <div class="space-y-0.5">
                <span class="font-bold block">Tarifa de entrega:</span>
                <p>El costo del domicilio, si corresponde, será confirmado por WhatsApp según tu zona.</p>
              </div>
            </div>

          </div>

        </form>
      `}

    </div>
  `;

  // --- LISTENERS ---
  const backBtn = container.querySelector('#btn-back-to-sauces');
  if (backBtn) {
    backBtn.onclick = () => cartStore.goToStage(2);
  }

  // Selección de tipo de entrega (Delivery vs Pickup)
  container.querySelectorAll('.delivery-card').forEach(card => {
    card.onclick = () => {
      const type = card.getAttribute('data-type');
      cartStore.setDeliveryType(type);
    };
  });

  // Inputs del formulario
  const nameInput = container.querySelector('#input-customer-name');
  if (nameInput) {
    nameInput.oninput = (e) => {
      cartStore.updateCustomerInfo({ name: e.target.value });
      const errEl = container.querySelector('#err-name');
      if (errEl) errEl.classList.add('hidden');
    };
  }

  const phoneInput = container.querySelector('#input-customer-phone');
  if (phoneInput) {
    phoneInput.oninput = (e) => {
      cartStore.updateCustomerInfo({ phone: e.target.value });
      const errEl = container.querySelector('#err-phone');
      if (errEl) errEl.classList.add('hidden');
    };
  }

  const writtenAddrInput = container.querySelector('#input-written-address');
  if (writtenAddrInput) {
    writtenAddrInput.oninput = (e) => {
      cartStore.updateCustomerInfo({ writtenAddress: e.target.value });
      const errEl = container.querySelector('#err-address');
      if (errEl) errEl.classList.add('hidden');
    };
  }

  // Selector de modo de dirección
  container.querySelectorAll('.addr-mode-btn').forEach(btn => {
    btn.onclick = () => {
      const mode = btn.getAttribute('data-mode');
      cartStore.updateCustomerInfo({ addressMode: mode });
    };
  });

  // Selector de método de pago
  container.querySelectorAll('.pay-btn').forEach(btn => {
    btn.onclick = () => {
      const method = btn.getAttribute('data-method');
      cartStore.updateCustomerInfo({ paymentMethod: method });
    };
  });
}
