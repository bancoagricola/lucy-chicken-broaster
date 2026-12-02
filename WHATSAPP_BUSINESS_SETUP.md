# 🍗 GUÍA DE CONFIGURACIÓN DE WHATSAPP BUSINESS
## LUCY Chicken Broaster — Flujo de Pedidos y Respuestas Rápidas

Esta guía explica paso a paso cómo configurar la aplicación gratuita **WhatsApp Business** para recibir, gestionar y organizar los pedidos provenientes del menú digital móvil de **LUCY Chicken Broaster**.

---

## 1. FLUJO GENERAL DEL CLIENTE

1. **El cliente escribe al WhatsApp del restaurante** (ej: *"Hola, quiero pedir"*).
2. **Recibe el mensaje de bienvenida automático o la respuesta rápida `/menu`** con el enlace al menú digital.
3. **El cliente abre el enlace en su celular**, elige sus presas broaster, personaliza hasta 2 salsas por presa, escoge entrega (recogida o domicilio con Nequi/Efectivo) y toca **"Enviar pedido por WhatsApp"**.
4. **Se abre nuevamente el chat de WhatsApp** con el mensaje completo del pedido precargado.
5. **El cliente presiona el botón "Enviar" de WhatsApp**.
6. **El personal de LUCY recibe el pedido**, verifica los detalles y responde con una plantilla de confirmación.

---

## 2. PLANTILLAS DE MENSAJES OFICIALES

Configura estos mensajes dentro de WhatsApp Business:

### A. Mensaje de Bienvenida Automático
> Se activa automáticamente cuando un cliente escribe por primera vez o después de 14 días sin actividad.

**Ruta en la app:**  
*Ajustes de empresa* (o *Herramientas para la empresa*) ➔ *Mensaje de bienvenida* ➔ Activar ➔ Editar texto:

```text
🍗 ¡Hola! ¡Bienvenido a LUCY Chicken Broaster! ❤️🔥

¡Qué gusto tenerte por aquí!

🛒 Ahora puedes realizar tu pedido desde nuestro menú digital.

👇 *Haz tu pedido aquí:*
https://tu-dominio-lucy.vercel.app

✅ Escoge tus piezas favoritas.
🥫 Selecciona tus salsas.
🛵 Elige recogida o domicilio.
📲 Confirma tu pedido y regresa a este WhatsApp para enviárnoslo.

¡Gracias por elegir LUCY! 😋
```

---

### B. Respuestas Rápidas (Atajos Manuales con "/")
> Se configuran en: *Herramientas para la empresa* ➔ *Respuestas rápidas* ➔ Botón *(+)*.  
> El personal solo debe escribir `/nombre` en el chat para enviar la plantilla al instante.

#### 1. Atajo: `/menu`
*Para clientes recurrentes o cuando pregunten por los precios/menú.*

- **Atajo:** `/menu`
- **Texto:**
```text
🍗 ¡Claro! Puedes realizar tu pedido desde nuestro menú digital:

🛒 https://tu-dominio-lucy.vercel.app

Selecciona tus productos, salsas y tipo de entrega. Al finalizar, regresarás a este chat con el pedido listo para enviarlo. ❤️
```

---

#### 2. Atajo: `/confirmado`
*Para confirmar la recepción del pedido y empezar la preparación.*

- **Atajo:** `/confirmado`
- **Texto:**
```text
🍗 ¡Recibimos tu pedido en LUCY Chicken Broaster!

Estamos revisando los detalles y te confirmaremos la preparación y entrega.

¡Gracias por elegirnos! ❤️
```

---

#### 3. Atajo: `/direccion`
*Para clientes que seleccionaron "La enviaré por WhatsApp" en el formulario de domicilio.*

- **Atajo:** `/direccion`
- **Texto:**
```text
📍 ¡Perfecto!

Envíanos tu ubicación o dirección de entrega por este chat para coordinar tu domicilio. 🛵
```

---

#### 4. Atajo: `/pago`
*Para clientes que eligieron pago por Nequi.*

- **Atajo:** `/pago`
- **Texto:**
```text
💳 Puedes realizar tu pago por Nequi al número:
📲 [TU_NUMERO_NEQUI] — LUCY Chicken Broaster

Por favor compártenos el comprobante por este medio para confirmar el despacho. ¡Gracias!
```

---

#### 5. Atajo: `/listo`
*Para avisar que el pedido ya puede recogerse en la sede.*

- **Atajo:** `/listo`
- **Texto:**
```text
🍗 ¡Tu pedido de LUCY está listo!

Ya puedes pasar a recogerlo por nuestra sede. ¡Muchas gracias por tu compra! ❤️
```

---

## 3. ORGANIZACIÓN POR ETIQUETAS (LABELS)

Para mantener los pedidos organizados sin perder el rastro de ningún cliente, crea las siguientes **5 etiquetas de colores** en WhatsApp Business:

1. 🟡 **1. Pedido recibido** (Cuando llega el mensaje con el pedido).
2. 🟠 **2. En preparación** (Cuando la cocina empieza a freír el pollo).
3. 🔵 **3. Listo para recoger** (Para pedidos con entrega en tienda).
4. 🟣 **4. En camino** (Cuando el domiciliario sale con el pedido).
5. 🟢 **5. Pedido finalizado** (Entregado y cobrado).

*Nota: Con la versión gratuita de WhatsApp Business, el cambio de etiquetas se realiza manualmente manteniendo presionado el chat y tocando el icono de etiqueta.*

---

## 4. CONSEJOS OPERATIVOS

- **Número oficial:** Asegúrate de colocar el número en `src/config/restaurant.js` con el formato `573001234567` (sin `+` ni espacios).
- **Tarifa de domicilio:** Como cada zona o barrio puede tener una distancia distinta, confirma el costo de envío directamente al recibir el pedido antes de despachar.
- **Seguridad:** Nunca utilices bots no oficiales ni scripts que intenten interceptar WhatsApp Web de forma no autorizada. El flujo oficial vía enlace `https://wa.me/...` es 100% seguro, gratuito y no expone la cuenta a baneos o bloqueos.
