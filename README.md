# Suculentas — E-Commerce de Productos de Jardinería

Tienda en línea básica desarrollada en **React** como proyecto académico. Permite explorar productos por categoría, ver detalles, agregar al carrito y finalizar la compra. Los datos se almacenan en **Firebase Firestore**.

**Deploy en Netlify** https://proyecto-coder-react-js.netlify.app/ 

## Funcionalidades

-  Listado de productos desde **Firebase Firestore**
-  Filtro por categorías: **Maceteros**, **Plantas**, **Semillas**
-  Página de detalle con:
        - Imagen, nombre, precio, stock y descripción
        - Selector de cantidad
        - Botón "Agregar al carrito"
-  Carrito de compras con **Context API**
-  Checkout con formulario (nombre, teléfono, email, dirección)
-  Guardado de órdenes en Firestore
-  Precios formateados en **moneda chilena** "$ 2.990"
-  Diseño responsive con **Bootstrap**
-  Navbar con logo y contador de productos en el carrito
-  Footer con información de contacto


## Tecnologías utilizadas

- **React** (v18+)
- **React Router DOM** (v6+)
- **Firebase** (Firestore)
- **Context API** (gestión global del carrito)
- **Bootstrap 5** (diseño responsive)
- **Vite** (bundler y servidor de desarrollo)

## Estructura del proyecto

src/

components/ # Componentes reutilizables (NavBar, Footer)
components/containers # Componentes con lógica (ProductListContainer, Cart)
components/presentation # Componentes visuales (ProductCard, CartItem)
context/ # CartContext.jsx
pages/ # Páginas principales (ItemDetail, CheckoutForm)
services/ # Configuración de Firebase
hooks/ # useProducts.js
App.jsx # Rutas principales

## Notas

- Este proyecto es básico y educativo, no incluye autenticación ni pasarelas de pago reales.
- Las órdenes se guardan en la colección orders de Firestore.
- El formato de precios sigue el estándar chileno (es-CL).

## Autor

Desarrollado por: Juan Carlos Molina G.
Curso: Frontend - React JS - CoderHouse 2025

## Screenshots

| Home | Detalle del producto | Carrito | Checkout |

| ![Home](/public/images/screenshot/screenshot-home.png) 
| ![Detalle](/public/images/screenshot/screenshot-itemdetail.png) 
| ![Carrito](/public/images/screenshot/screenshot-carrito.png) 
| ![Checkout](/public/images/screenshot/screenshot-checkout.png) 