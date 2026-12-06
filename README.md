# Mini Tienda Virtual - ShopGT Guatemala

Aplicación móvil Android de una tienda virtual para la empresa ficticia ShopGT Guatemala. Es un proyecto universitario del curso **Aplicaciones Móviles II** (Ingeniería en Sistemas), hecho con React Native (Expo), que consume la API pública [DummyJSON](https://dummyjson.com/docs/products) para mostrar productos, buscarlos, filtrarlos por categoría y armar un carrito de compras.

## Capturas

| Inicio | Catálogo | Detalle | Carrito | Confirmación |
|---|---|---|---|---|
| ![Inicio](docs/capturas/inicio.png) | ![Catálogo](docs/capturas/catalogo.png) | ![Detalle](docs/capturas/detalle.png) | ![Carrito](docs/capturas/carrito.png) | ![Confirmación](docs/capturas/confirmacion.png) |

## Funcionalidades

- **Inicio:** pantalla de bienvenida con acceso al catálogo.
- **Catálogo:** 194 productos de DummyJSON en dos columnas, con imagen, nombre, categoría, valoración, precio en quetzales y botón para añadir al carrito.
- **Búsqueda y filtrado:** búsqueda en tiempo real (espera 400 ms antes de consultar la API), filtro por categorías en español y mensaje amigable cuando no hay resultados.
- **Detalle:** galería deslizable, descripción, precio, porcentaje de descuento, valoración y stock. Avisa cuando quedan pocas unidades y bloquea la compra si el producto está agotado.
- **Carrito:** cambiar cantidades, eliminar productos, subtotal por producto y total en tiempo real. La compra se confirma antes de finalizar y muestra un número de pedido.
- **Manejo de errores:** sin internet, la app muestra un mensaje con el botón **Reintentar** y no se cierra.

## Tecnologías

| Tecnología | Para qué la usamos |
|---|---|
| React Native + Expo | App Android, probada con Expo Go |
| React Navigation (Native Stack + Bottom Tabs) | Navegación: flujo de compra y pestaña del carrito |
| Context API (`CartContext`) | Estado global del carrito |
| `fetch` + DummyJSON | Productos, búsqueda y categorías |
| EAS Build | Generación del APK |
| GitHub + Figma | Trabajo en equipo y bocetos |

## Requisitos

- [Node.js](https://nodejs.org/) versión LTS, 22.13 o superior (Expo SDK 58 no funciona con versiones anteriores)
- Git
- La app **Expo Go** instalada en un celular Android ([Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent))
- El celular y la computadora deben estar en la misma red Wi-Fi

## Cómo correr la app

1. Clona el repositorio y entra a la carpeta:

   ```bash
   git clone https://github.com/dquancruz/ShopGT.git
   cd ShopGT
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   npx expo start
   ```

4. Abre **Expo Go** en el celular y escanea el código QR que aparece en la terminal.

Si el celular no logra conectarse, prueba con `npx expo start --tunnel`.

## Instalar sin Expo Go (APK)

1. En el celular Android, descarga el APK desde [este enlace](https://expo.dev/artifacts/eas/mF9CK1mGuTecEHKszDNwVlY4_vs87I1aurGk6J74PgY.apk) (también está en la [página del build](https://expo.dev/accounts/dquancruz/projects/mini-tienda-shopgt/builds/02706f73-669a-4f47-a97e-5c4a32608abe)).
2. Ábrelo y, si Android lo pide, permite instalar apps desde ese origen.
3. Abre **ShopGT Mini Tienda**. No necesita Expo Go ni estar en la misma red que la computadora.

## Estructura de carpetas

```
.
├── App.js              # Punto de entrada de la app
├── app.json            # Configuración de Expo
├── docs/               # Bocetos, tema visual, pruebas y capturas
├── src/
│   ├── api/            # Llamadas a la API de DummyJSON
│   ├── components/     # Componentes reutilizables
│   ├── context/        # Estado global (carrito)
│   ├── navigation/     # Tabs y stacks de React Navigation
│   ├── screens/        # Pantallas de la app
│   ├── theme/          # Colores, tipografía y espaciados
│   └── utils/          # Funciones de ayuda
└── .github/            # Plantillas de issues y pull requests
```

## Diseño

Los bocetos de todas las pantallas están en [`docs/bocetos/`](docs/bocetos/). Los colores, la tipografía y los espaciados están centralizados en `src/theme/`, y la guía de uso está en [`docs/tema.md`](docs/tema.md).

| Color | Hex | Uso |
|---|---|---|
| Azul marino | `#173F68` | Encabezados, títulos y precios |
| Naranja | `#F59E0B` | Botones principales |
| Gris claro | `#F3F4F6` | Fondo de las pantallas |
| Texto | `#1F2937` | Texto principal |

Tipografías: Poppins (títulos) y Roboto (texto).

## Pruebas

La app se probó en un celular Android con Expo Go en cuatro rondas de pruebas manuales. La lista de 44 pruebas por módulo está en [`docs/pruebas.md`](docs/pruebas.md). Cada error encontrado se reportó como issue con pasos y captura, y se cerró al verificar la corrección.

## Cómo subir cambios

1. Antes de empezar, ejecuta `git pull`.
2. Haz commits pequeños con mensajes claros (`feat:`, `fix:`, `docs:`).
3. Cuando termines un issue, escribe `closes #N` en el mensaje del último commit para que se cierre solo. Ejemplo: `feat: pantalla del carrito (closes #24)`.
4. Luego ejecuta `git push` a main.

## Equipo

| Rol | Integrante | GitHub | Módulo |
|---|---|---|---|
| P1 – Líder técnico | Daniel Enrique Quán Cruz | [@dquancruz](https://github.com/dquancruz) | API, navegación, carrito (lógica), integración |
| P2 – Catálogo | Michael Zain de León Garrido | [@MichaelUdeo](https://github.com/MichaelUdeo) | Catálogo y tarjeta de producto |
| P3 – Búsqueda y filtrado | Luis Enrique Matóm de Páz | [@lmatom](https://github.com/lmatom) | Búsqueda, categorías y estado vacío |
| P4 – Detalle de producto | Ronald Denilson Escalante Melgar | [@ronyMelgar](https://github.com/ronyMelgar) | Detalle y galería de imágenes |
| P5 – Carrito | Daniel Alexander Oliva Estrada | [@XanderiukS](https://github.com/XanderiukS) | Carrito y confirmación de compra |
| P6 – Diseño, QA y presentación | Jerson Enrique Chiyal Chiroy | [@jersonchiyal3-star](https://github.com/jersonchiyal3-star) | Bocetos, tema visual, inicio y pruebas |

## Créditos

Datos de productos: [DummyJSON](https://dummyjson.com). Proyecto académico: no realiza compras reales.
