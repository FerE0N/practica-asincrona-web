// Lógica asíncrona para el filtrado por categoría (js/filter.js)

(function () {
  const selectCategoria = document.getElementById("selectCategoria");
  const inputBusqueda = document.getElementById("inputBusqueda"); // Para mantener búsqueda actual
  const mensaje = document.getElementById("mensaje");
  const listaProductos = document.getElementById("listaProductos");
  const loader = document.getElementById("loader");

  if (!selectCategoria || !mensaje || !listaProductos) {
    console.error("Faltan elementos en el DOM para el filtro por categoría");
    return;
  }

  selectCategoria.addEventListener("change", filtrarPorCategoria);

  async function filtrarPorCategoria() {
    const categoriaId = selectCategoria.value;
    const terminoActual = inputBusqueda ? inputBusqueda.value.trim() : "";
    
    // Construimos la URL combinando término de búsqueda si existe y la categoría
    let url = `/api/productos?categoria=${encodeURIComponent(categoriaId)}`;
    if (terminoActual) {
       url += `&q=${encodeURIComponent(terminoActual)}`;
    }

    mensaje.textContent = "Filtrando productos...";
    listaProductos.innerHTML = "";

    // Mostrar la animación de carga
    if (loader) loader.style.display = "flex";

    try {
      const respuesta = await fetch(url);

      if (!respuesta.ok) {
        throw new Error("No se pudo obtener la información filtrada por categoría");
      }

      const productos = await respuesta.json();

      if (productos.length === 0) {
        mensaje.textContent = `No se encontraron productos en esta categoría.`;
      } else {
        mensaje.textContent = `Se encontraron ${productos.length} productos`;
        
        productos.forEach((producto) => {
          const tarjeta = document.createElement("div");
          tarjeta.classList.add("tarjeta");

          let icono = "fa-box";
          if (producto.categoria === "Tecnología") icono = "fa-laptop";
          else if (producto.categoria === "Accesorios") icono = "fa-keyboard";
          else if (producto.categoria === "Audio") icono = "fa-headphones";

          tarjeta.innerHTML = `
            <div class="icono-producto"><i class="fa-solid ${icono}"></i></div>
            <h3>${producto.nombre}</h3>
            <p><strong>Precio:</strong> $${producto.precio}</p>
            <p><strong>Categoría:</strong> ${producto.categoria}</p>
          `;

          listaProductos.appendChild(tarjeta);
        });
      }

    } catch (error) {
      mensaje.textContent = "Ocurrió un error al filtrar los productos";
      console.error(error);
    } finally {
      // Ocultar la animación de carga
      if (loader) loader.style.display = "none";
    }
  }
})();
