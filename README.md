# Práctica: Presentación Asíncrona de Información Web 🚀

Este proyecto es una práctica de desarrollo web profesional orientada a la **presentación asíncrona de información**. Utiliza un backend ligero construido con Express.js que sirve una API simulada de productos, la cual incluye un retraso intencional para practicar el manejo de peticiones asíncronas (como la visualización de estados de carga) desde el frontend.

## 📋 Características

- **API REST simulada:** Endpoint `/api/productos` que devuelve un listado de productos en formato JSON con un retraso de 1.5 segundos. Soporta filtrado por nombre y categoría de manera combinada (`?q=&categoria=`).
- **Frontend Vanilla:** Interfaz de usuario construida con HTML, CSS y JavaScript puro (sin frameworks), sirviéndose estáticamente desde la carpeta `public`.
- **Filtros Asíncronos y UX Mejorada:** Funcionalidad para buscar productos en tiempo real y filtrarlos dinámicamente usando un menú de categorías. Incluye una **Animación de Carga Asíncrona (Spinner)** diseñada con puro CSS para proveer feedback inmediato cada vez que el programa se conecta a la API sin recargar la página.
- **Manejo de asincronía:** Práctica ideal para la utilización de `fetch` API, manejo de promesas (`async/await`) y renderizado dinámico del DOM.

## 🛠️ Tecnologías Utilizadas

- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)

## 📂 Estructura del Proyecto

```text
practica-asincrona-web/
├── public/                 # Archivos estáticos del frontend
│   ├── css/                # Estilos modulares adiciones
│   │   └── filter.css      # Estilos del filtro de categorías
│   ├── js/                 # Archivos de control adicionales
│   │   └── filter.js       # Lógica asíncrona del filtro de categorías
│   ├── app.js              # Lógica para cargar todos los productos
│   ├── index.html          # Vista principal con buscador y filtros
│   ├── search.js           # Lógica asíncrona del buscador por nombre
│   ├── search.css          # Estilos del buscador
│   └── styles.css          # Estilos generales de la aplicación
├── .gitignore
├── package.json            # Dependencias y scripts del proyecto
├── package-lock.json
└── server.js               # Código del servidor (Express) y rutas de la API
```

## ⚙️ Requisitos Previos

Asegúrate de tener instalado en tu máquina local:
- [Node.js](https://nodejs.org/) (versión 14 o superior recomendada).

## 🚀 Instalación y Uso

1. **Clonar el repositorio o descargar el código.**
2. **Abrir una terminal** en la carpeta del proyecto (`practica-asincrona-web`).
3. **Instalar las dependencias** de Node:
   ```bash
   npm install
   ```
4. **Iniciar el servidor local:**
   ```bash
   npm start
   ```
   *(También puedes usar `node server.js`)*
5. **Abrir la aplicación en el navegador:**
   Navega a [http://localhost:3000](http://localhost:3000) para ver la interfaz y probar la presentación asíncrona de los datos.

## 💡 Notas Adicionales
Este proyecto es parte de la asignatura de **Desarrollo Web Profesional (8° Cuatrimestre)** y se enfoca puntualmente en las técnicas del segundo parcial para el manejo y presentación eficiente de información obtenida del lado del servidor de con métodos asíncronos.
