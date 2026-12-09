/**
 * COMPONENTE: BANNER DE BIENVENIDA COMPACTO
 * "¡El antojo empieza aquí! 🔥"
 * Mantener moderado en altura para priorizar la visibilidad de los productos.
 */

export function renderWelcomeBanner(container) {
  container.innerHTML = `
    <section class="max-w-xl mx-auto px-4 pt-3 pb-1 select-none">
      <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#B51226] via-[#910D1E] to-[#B51226] p-4 text-white shadow-md border-b-2 border-[#F28C00]">
        
        <!-- Elemento decorativo sutil inspirado en el logo circular -->
        <div class="absolute -right-6 -bottom-6 w-32 h-32 rounded-full border-8 border-[#F28C00]/20 pointer-events-none"></div>
        <div class="absolute right-4 top-2 text-[#FFAD32]/15 text-7xl font-barlow font-black pointer-events-none select-none">
          LUCY
        </div>

        <div class="relative z-10 flex flex-col gap-1 pr-6">
          <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F28C00]/25 backdrop-blur-sm border border-[#FFAD32]/40 w-fit">
            <span class="w-2 h-2 rounded-full bg-[#FFAD32] animate-pulse"></span>
            <span class="text-[11px] font-bold text-[#FFF4E8] tracking-wide uppercase">
              Menú Digital Oficial
            </span>
          </div>

          <h1 class="font-barlow text-2xl sm:text-3xl font-black tracking-tight text-[#FFFDF9] uppercase mt-1 leading-tight drop-shadow-sm">
            ¡El antojo empieza aquí! <span class="text-[#FFAD32]">🔥</span>
          </h1>
          
          <p class="font-sans text-xs sm:text-sm text-[#FFF4E8]/90 font-medium leading-snug">
            Arma tu pedido con el mejor sabor de <span class="font-bold text-white">LUCY Chicken Broaster</span>.
          </p>
        </div>
      </div>
    </section>
  `;
}
