/**
 * COMPONENTE: TOAST DE NOTIFICACIONES RÁPIDAS
 * Muestra alertas no intrusivas en la parte superior/inferior.
 */

let activeToastTimeout = null;

export function initToastSystem(container) {
  window.addEventListener('lucy-toast', (event) => {
    const { message, type = 'info', duration = 3200 } = event.detail || {};
    showToast(container, message, type, duration);
  });

  window.addEventListener('lucy-sauce-limit-reached', (event) => {
    const { max } = event.detail || { max: 2 };
    showToast(container, `Máximo ${max} salsas por cada presa de pollo 🍗`, 'warning', 3000);
  });
}

function showToast(container, message, type, duration) {
  if (activeToastTimeout) {
    clearTimeout(activeToastTimeout);
  }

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

  activeToastTimeout = setTimeout(() => {
    container.innerHTML = '';
  }, duration);
}
