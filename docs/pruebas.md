# Checklist de pruebas manuales – ShopGT

> T28 · #28 (escribir) y T30 · #30 (ejecutar). Responsable: P6 – Diseño, QA y presentación.
> Se prueba en un **celular Android con Expo Go** (y al final con el **APK**) sobre la rama `main`.

**Cómo usar esta lista**
1. Antes de cada prueba, haz `git pull` de `main` y abre la app desde cero.
2. Marca ✅ si pasa, ❌ si falla. Si falla, crea un Issue con la etiqueta **`bug`** (plantilla abajo) y asígnalo al dueño del módulo.
3. Las pruebas marcadas **📴** se hacen con **modo avión / sin internet**.

**Datos de la ronda**

| Fecha | Commit probado (`git log -1 --oneline`) | Dispositivo / Android | Probó |
|---|---|---|---|
| | | | |

---

## 0. Inicio y navegación (P6 + P1)

| ID | Prueba | Pasos | Resultado esperado | ✅/❌ | Issue |
|---|---|---|---|---|---|
| IN-01 | La app abre | Abrir la app | Se ve la pantalla de Inicio sin errores rojos | | |
| IN-02 | Contenido de Inicio | Revisar Inicio | Encabezado navy con logo y "Tu tienda, más cerca.", bienvenida, ilustración del carrito, botón naranja **Ver catálogo** y tarjeta de Envíos / Compra segura | | |
| IN-03 | Botón Ver catálogo | Tocar **Ver catálogo** | Abre la pantalla Catálogo | | |
| IN-04 | Tab Carrito desde cualquier pantalla | Desde Inicio, Catálogo y Detalle tocar el tab **Carrito** | Siempre abre el Carrito | | |
| IN-05 | Botón atrás | En Detalle presionar atrás (Android) | Regresa al Catálogo sin perder la lista | | |
| IN-06 | Sigue el boceto | Comparar Inicio con `docs/bocetos/01-inicio.png` | Colores, textos y orden coinciden | | |

## 1. Catálogo (P2)

| ID | Prueba | Pasos | Resultado esperado | ✅/❌ | Issue |
|---|---|---|---|---|---|
| CA-01 | Carga de productos | Entrar al Catálogo | Se ve el **Loader** y luego la lista de productos | | |
| CA-02 | Tarjeta completa | Revisar una tarjeta | Tiene **imagen, nombre, categoría, rating (★), precio y botón + Añadir al carrito** | | |
| CA-03 | Formato de precio | Revisar precios | Símbolo de moneda y siempre 2 decimales (hoy `$1,299.99`; si el equipo decide usar quetzales, `Q1,299.99`) | | |
| CA-04 | Desplazamiento | Hacer scroll rápido hasta abajo | La lista se mueve fluida, sin saltos ni pantallas en blanco | | |
| CA-05 | Añadir desde tarjeta | Tocar **Añadir al carrito** en un producto | El badge del tab Carrito aumenta y el producto aparece en el Carrito | | |
| CA-06 | Abrir detalle | Tocar 3 productos distintos | Cada uno abre **su propio** detalle | | |
| CA-07 📴 | Sin internet | Activar modo avión y abrir el Catálogo | Aparece **ErrorMessage** con botón **Reintentar** (sin cerrar la app) | | |
| CA-08 📴 | Reintentar | Quitar modo avión y tocar **Reintentar** | Se cargan los productos | | |

## 2. Búsqueda y filtrado (P3)

| ID | Prueba | Pasos | Resultado esperado | ✅/❌ | Issue |
|---|---|---|---|---|---|
| BU-01 | Búsqueda en tiempo real | Escribir `phone` | La lista cambia mientras se escribe | | |
| BU-02 | No una llamada por tecla | Escribir rápido `laptop` | La lista no "parpadea" con cada letra; se actualiza al dejar de escribir | | |
| BU-03 | Borrar búsqueda | Tocar el botón de borrar (✕) | El texto se borra y vuelve la lista completa | | |
| BU-04 | Sin resultados | Buscar `zzzzzz` | Aparece **EmptyState** con mensaje amigable e ícono | | |
| BU-05 | Filtrar por categoría | Tocar una categoría (ej. *smartphones*) | Solo se muestran productos de esa categoría y el chip queda **resaltado** | | |
| BU-06 | Opción Todas | Tocar **Todas** | Se quita el filtro y vuelve la lista completa | | |
| BU-07 | Mayúsculas | Buscar `PHONE` | Muestra los mismos resultados que `phone` | | |
| BU-08 📴 | Buscar sin internet | Modo avión y buscar algo | Mensaje de error claro, la app no se cierra | | |

## 3. Detalle de producto (P4)

| ID | Prueba | Pasos | Resultado esperado | ✅/❌ | Issue |
|---|---|---|---|---|---|
| DE-01 | Carga del detalle | Tocar un producto | Se ve Loader y luego el detalle; el **título** de la pantalla es el nombre | | |
| DE-02 | Datos completos | Revisar el detalle | Nombre, descripción, precio, **% de descuento**, **stock** y rating visibles | | |
| DE-03 | Galería | Deslizar las imágenes | Se recorren todas y el indicador (puntos) marca la actual | | |
| DE-04 | Stock bajo | Abrir un producto con stock < 10 | El stock se ve resaltado (color de advertencia) | | |
| DE-05 | Añadir con confirmación | Tocar **Añadir al carrito** | Aparece confirmación visual y el producto está en el Carrito | | |
| DE-06 | Añadir dos veces | Tocar Añadir 2 veces | En el Carrito aparece **una sola fila con cantidad 2** | | |
| DE-07 📴 | Sin internet | Modo avión y abrir un producto | ErrorMessage con Reintentar | | |

## 4. Carrito y compra (P5)

| ID | Prueba | Pasos | Resultado esperado | ✅/❌ | Issue |
|---|---|---|---|---|---|
| CR-01 | Carrito vacío | Abrir Carrito sin productos | EmptyState "Tu carrito está vacío" | | |
| CR-02 | Fila del carrito | Agregar un producto | Muestra imagen, nombre, precio unitario y subtotal | | |
| CR-03 | Aumentar cantidad | Tocar **+** | Subtotal y **total** se actualizan al instante | | |
| CR-04 | Bajar a 0 | Tocar **−** hasta 0 | El producto se elimina del carrito | | |
| CR-05 | Botón eliminar | Tocar eliminar | El producto desaparece y el total baja | | |
| CR-06 | Total correcto | Agregar 3 productos distintos con cantidades | El total = suma de (precio × cantidad), verificado con calculadora | | |
| CR-07 | Badge del tab | Agregar y quitar productos | El número cambia; **no aparece** si el carrito está vacío | | |
| CR-08 | Cancelar compra | Finalizar compra → **Cancelar** | Se cierra la alerta y el carrito sigue igual | | |
| CR-09 | Confirmar compra | Finalizar compra → **Aceptar** | Abre Confirmación con artículos y total | | |
| CR-10 | Carrito vacío después | Tras confirmar, ir al Carrito | El carrito está vacío y el badge desapareció | | |

## 5. Flujo completo y APK (P1 + todos)

| ID | Prueba | Pasos | Resultado esperado | ✅/❌ | Issue |
|---|---|---|---|---|---|
| FL-01 | Flujo de punta a punta | Inicio → Catálogo → buscar → Detalle → Añadir → Carrito → Finalizar → Confirmación | Todo sin errores | | |
| FL-02 | Coherencia visual | Recorrer las 5 pantallas y compararlas con `docs/bocetos/` | Mismos colores, tipografía y espaciados (todo sale de `src/theme`); botones naranja con texto navy | | |
| FL-03 | Rotar / volver a la app | Minimizar la app y regresar | El carrito conserva los productos | | |
| FL-04 | APK | Instalar el APK en un Android **sin Expo Go** | La app abre y el flujo FL-01 funciona | | |
| FL-05 📴 | Recuperación | Perder internet a mitad del flujo y recuperarlo | La app muestra error y luego se recupera con Reintentar | | |

---

## Resumen de la ronda (T30)

| Módulo | Pruebas | Pasaron | Fallaron | Issues creados |
|---|---|---|---|---|
| Inicio / navegación | 6 | | | |
| Catálogo | 8 | | | |
| Búsqueda y filtrado | 8 | | | |
| Detalle | 7 | | | |
| Carrito | 10 | | | |
| Flujo completo / APK | 5 | | | |
| **Total** | **44** | | | |

---

## Plantilla para reportar un bug (Issue con label `bug`)

```markdown
**Título:** [Módulo] Descripción corta  (ej. [Carrito] El total no baja al eliminar)

**Prueba:** CR-05
**Asignado a:** @usuario-del-dueño-del-módulo

**Pasos para reproducir**
1.
2.
3.

**Resultado esperado:**
**Resultado obtenido:**

**Captura / video:** (adjuntar)
**Dispositivo:** Android __ · Expo Go / APK
**Commit:** abc1234
**Gravedad:** Crítico (bloquea el flujo) / Medio / Bajo (visual)
```
