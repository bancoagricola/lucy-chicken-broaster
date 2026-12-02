# 🍗 LUCY Mobile Ordering — LUCY Chicken Broaster
## Menú digital móvil y sistema de pedidos con integración a WhatsApp Business

Aplicación web móvil para **LUCY Chicken Broaster**, diseñada con arquitectura Mobile-First de alta fidelidad, cálculo reactivo de compras, selección granular de salsas por unidad y generación instantánea del pedido precargado en WhatsApp Business.

---

## 🚀 CARACTERÍSTICAS PRINCIPALES

- **Experiencia App Móvil Nativa:** Sin descargas, sin registros, sin contraseñas ni correos obligatorios. Funciona directamente desde el navegador de cualquier celular.
- **Identidad de Marca Oficial:** Incorpora el logo original de LUCY Chicken Broaster, paleta cálida gastronómica (rojo `#B51226`, naranja `#F28C00`, crema `#FFF4E8`), tipografía de impacto *Barlow Condensed* y diseño circular retro-comercial.
- **Catálogo Centralizado:** 6 tarjetas de productos y 8 variantes de compra con precios exactos en pesos colombianos (COP).
  - Par de alas: $7.500 COP
  - Colombina: $6.000 COP
  - Cuadro: $7.000 COP
  - Pierna pernil: $13.000 COP
  - Pechuga: Media ($7.500) y Completa ($15.000) independientes
  - Pollo: Medio ($22.000) y Entero ($43.000) independientes
- **Personalización de Salsas por Unidad:** Hasta 2 salsas por cada unidad de producto entre 7 opciones (Ajo, De la casa, Tomate, Rosada, Miel, Miel picante, Sin salsa) con función de copiado rápido "Aplicar a todas".
- **Opciones de Entrega:**
  - *Lo recogeré:* Resumen directo sin campos innecesarios.
  - *Por domiciliario:* Formulario con teléfono colombiano validado (`type=tel`), selección de dirección (escrita o envío por chat) y métodos de pago (Nequi / Efectivo).
- **Integración Segura con WhatsApp:** Enlace oficial `https://wa.me/...` con mensaje estructurado, saltos de línea y emojis.
- **PWA Lista:** Web App Manifest, soporte para pantalla completa, viewport seguro y Service Worker para uso en redes móviles.
- **Compatibilidad Universal:** Funciona al 100% abriendo directamente `index.html` o sirviéndola con Vite/Vercel/Netlify.

---

## 📁 ESTRUCTURA DEL PROYECTO

```text
menu/
├── public/
│   ├── images/
│   │   ├── brand/
│   │   │   └── lucy-logo.png          <- Logo oficial original
│   │   └── products/                  <- Ilustraciones y fotos webp de productos
│   │       ├── par-alas.svg / .webp
│   │       ├── colombina.svg / .webp
│   │       ├── cuadro.svg / .webp
│   │       ├── pierna-pernil.svg / .webp
│   │       ├── media-pechuga.svg / .webp
│   │       ├── pechuga-completa.svg / .webp
│   │       ├── medio-pollo.svg / .webp
│   │       └── pollo-entero.svg / .webp
│   ├── icons/
│   │   ├── icon-192.png
│   │   └── icon-512.png
│   └── manifest.json
├── src/
│   ├── config/
│   │   └── restaurant.js              <- Datos editables de LUCY (WhatsApp, Nequi, etc.)
│   ├── data/
│   │   ├── products.js                <- Catálogo centralizado de 6 tarjetas / 8 variantes
│   │   └── sauces.js                  <- 7 salsas y reglas de personalización
│   ├── utils/
│   │   ├── currency.js                <- Formato moneda COP ($XX.XXX)
│   │   ├── validation.js              <- Validaciones de celular y dirección
│   │   └── whatsapp.js                <- Generador del mensaje y enlace oficial
│   ├── state/
│   │   └── cartStore.js               <- Estado reactivo y persistencia LocalStorage
│   ├── components/
│   │   ├── Header.js                  <- Barra superior con logo y badge
│   │   ├── WelcomeBanner.js           <- Banner "¡El antojo empieza aquí! 🔥"
│   │   ├── StepProgress.js            <- Progreso de las 3 etapas
│   │   ├── ProductCard.js             <- Tarjetas de producto y controles +/-
│   │   ├── CartBottomSheet.js         <- Carrito deslizable
│   │   ├── StickyBottomBar.js         <- Barra fija de total y acción
│   │   ├── SauceCustomizer.js         <- Etapa 2 de personalización de salsas
│   │   ├── DeliveryStage.js           <- Etapa 3: Recogida vs Domicilio y formulario
│   │   ├── OrderReviewModal.js        <- Revisión final antes de enviar a WhatsApp
│   │   ├── Toast.js                   <- Alertas visuales rápidas
│   │   └── Icons.js                   <- Iconos vectoriales integrados
│   └── app.js                         <- Inicializador principal de la app
├── index.html                         <- Entrada HTML5 con Tailwind y tipografías
├── package.json                       <- Configuración para Vite / Vercel
├── vite.config.js                     <- Configuración del servidor de desarrollo
├── sw.js                              <- Service Worker PWA
├── WHATSAPP_BUSINESS_SETUP.md         <- Guía de mensajes y respuestas rápidas
└── README.md                          <- Documentación del proyecto
```

---

## 🛠️ CÓMO PERSONALIZAR LOS DATOS COMERCIALES

### 1. Configurar el WhatsApp oficial y datos del restaurante
Abre el archivo [restaurant.js](file:///c:/Users/Banco%20Agrario/Downloads/menu/src/config/restaurant.js):

```javascript
export const RESTAURANT_CONFIG = {
  brandName: 'LUCY Chicken Broaster',
  whatsappNumber: '573001234567',  // 👈 Coloca aquí el número de WhatsApp oficial (57 + 10 dígitos)
  physicalAddress: 'Calle 10 # 5-20', // 👈 Dirección de la sede (opcional)
  nequiNumber: '300 123 4567',        // 👈 Número de Nequi para recibir pagos (opcional)
  // ...
};
```

### 2. Modificar precios o agregar variantes
Abre el archivo [products.js](file:///c:/Users/Banco%20Agrario/Downloads/menu/src/data/products.js) y ajusta los valores numéricos:

```javascript
{
  id: 'par-alas',
  name: 'Par de alas',
  presentation: '1 par (2 piezas)',
  price: 7500, // 👈 Precio en pesos colombianos
}
```

### 3. Reemplazar las fotos de los productos
Las fotos oficiales deben ubicarse en `public/images/products/` con formato `.webp`:
- `par-alas.webp`
- `colombina.webp`
- `cuadro.webp`
- `pierna-pernil.webp`
- `media-pechuga.webp`
- `pechuga-completa.webp`
- `medio-pollo.webp`
- `pollo-entero.webp`

*Si aún no tienes las fotos reales, la aplicación ya incluye ilustraciones vectoriales de cada presa que se muestran automáticamente como fallback elegante sin romper el diseño.*

---

## 🌐 CÓMO PROBAR Y PUBLICAR LA APLICACIÓN

### En Local:
1. Puedes abrir directamente el archivo `index.html` en Google Chrome o Microsoft Edge.
2. Si tienes Node.js instalado, puedes ejecutar en la terminal:
   ```bash
   npm install
   npm run dev
   ```

### En Producción (Vercel o Netlify):
1. **Netlify:** Simplemente arrastra la carpeta `menu` en el panel de [Netlify Drop](https://app.netlify.com/drop). Obtendrás un enlace HTTPS corto e inmediato (ej: `lucy-broaster.netlify.app`).
2. **Vercel:** Sube el proyecto a GitHub y conéctalo en Vercel, o utiliza `npx vercel` desde la terminal.
3. Copia el enlace obtenido y configúralo en el **Mensaje de Bienvenida** y la **Respuesta Rápida `/menu`** de WhatsApp Business siguiendo la guía [WHATSAPP_BUSINESS_SETUP.md](file:///c:/Users/Banco%20Agrario/Downloads/menu/WHATSAPP_BUSINESS_SETUP.md).

---

## 🧪 PRUEBAS FUNCIONALES VERIFICADAS

- [x] **Prueba 1: Pedido sencillo:** 1 Par de alas = $7.500 COP.
- [x] **Prueba 2: Pedido combinado:** 2 Pares de alas + 1 Colombina + 1 Medio pollo = $43.000 COP.
- [x] **Prueba 3: Presentaciones independientes:** 1 Media pechuga ($7.500) + 1 Pechuga completa ($15.000) = $22.500 COP.
- [x] **Prueba 4: Controles de cantidad:** Incremento, decremento a cero con eliminación de carrito y actualización en tiempo real.
- [x] **Prueba 5: Límite de salsas:** Máximo 2 salsas por unidad; bloqueo al intentar agregar una tercera y feedback visual.
- [x] **Prueba 6: Sin salsa:** Exclusión mutua funcionando automáticamente.
- [x] **Prueba 7: Múltiples unidades:** Unidades independientes de un mismo producto con salsas diferentes y botón "Aplicar a todas".
- [x] **Prueba 8: Recogida en tienda:** Resumen limpio sin campos innecesarios de domicilio.
- [x] **Prueba 9: Domicilio escrito:** Validación de nombre, celular de 10 dígitos, dirección y método de pago.
- [x] **Prueba 10: Dirección por WhatsApp:** Opción funcional con indicación en el pedido.
- [x] **Prueba 11: Nequi y Efectivo:** Registro correcto del método seleccionado.
- [x] **Prueba 12: Enlace de WhatsApp:** Generación `https://wa.me/...` con codificación limpia de emojis y saltos de línea.
- [x] **Prueba 13: Persistencia:** LocalStorage preserva el carrito y las selecciones entre recargas.
- [x] **Prueba 14: Responsive:** Ajuste perfecto en 320px, 360px, 390px, 430px y pantallas de escritorio.
