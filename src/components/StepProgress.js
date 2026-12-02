/**
 * COMPONENTE: INDICADOR DE PROGRESO DE 3 ETAPAS
 * 1. Tu pedido  ->  2. Tus salsas  ->  3. Entrega
 * Permite navegar hacia atrás sin perder datos.
 */

import { cartStore } from '../state/cartStore.js';
import { Icons } from './Icons.js';

export function renderStepProgress(container) {
  const state = cartStore.getState();
  const currentStage = state.currentStage;

  const steps = [
    { num: 1, title: 'Tu pedido', emoji: '🍗' },
    { num: 2, title: 'Tus salsas', emoji: '🥫' },
    { num: 3, title: 'Entrega', emoji: '🛵' }
  ];

  container.innerHTML = `
    <nav aria-label="Progreso del pedido" class="max-w-xl mx-auto px-4 py-3 select-none">
      <div class="bg-[#FFFDF9] rounded-2xl p-2 shadow-sm border border-[#F28C00]/20 flex items-center justify-between">
        ${steps.map((step, idx) => {
          const isCurrent = step.num === currentStage;
          const isPassed = step.num < currentStage;
          const isClickable = step.num <= currentStage || (step.num === 2 && state.hasItems);

          let circleClass = 'bg-[#FFF4E8] text-[#786B64] border-gray-200';
          let textClass = 'text-[#786B64] font-medium';
          
          if (isCurrent) {
            circleClass = 'bg-[#B51226] text-white border-[#B51226] ring-2 ring-[#B51226]/20 font-bold';
            textClass = 'text-[#B51226] font-bold';
          } else if (isPassed) {
            circleClass = 'bg-[#F28C00] text-white border-[#F28C00]';
            textClass = 'text-[#321B12] font-semibold';
          }

          return `
            <div 
              class="step-item flex-1 flex flex-col items-center cursor-pointer transition-all ${isClickable ? 'hover:opacity-80 active:scale-95' : 'cursor-not-allowed opacity-60'}"
              data-step="${step.num}"
            >
              <div class="flex items-center w-full justify-center">
                <!-- Línea conectora izquierda -->
                ${idx > 0 ? `<div class="h-0.5 flex-1 ${step.num <= currentStage ? 'bg-[#F28C00]' : 'bg-[#FFF4E8]'}"></div>` : ''}

                <!-- Círculo del paso -->
                <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-barlow tracking-wider border transition-all ${circleClass}">
                  ${isPassed ? Icons.Check("w-4 h-4 text-white") : step.num}
                </div>

                <!-- Línea conectora derecha -->
                ${idx < steps.length - 1 ? `<div class="h-0.5 flex-1 ${step.num < currentStage ? 'bg-[#F28C00]' : 'bg-[#FFF4E8]'}"></div>` : ''}
              </div>

              <div class="flex items-center gap-1 mt-1">
                <span class="text-xs ${textClass}">
                  ${step.title}
                </span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </nav>
  `;

  // Añadir interactividad de navegación
  const stepElements = container.querySelectorAll('.step-item');
  stepElements.forEach(el => {
    const targetStep = parseInt(el.getAttribute('data-step'), 10);
    el.onclick = () => {
      if (targetStep < currentStage) {
        cartStore.goToStage(targetStep);
      } else if (targetStep > currentStage) {
        cartStore.goToStage(targetStep);
      }
    };
  });
}
