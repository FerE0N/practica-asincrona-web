// Funcionalidad de Búsqueda Asíncrona (search.js)

(function () {
  const btnBuscar = document.getElementById("btnBuscar");
  const inputBusqueda = document.getElementById("inputBusqueda");
  const mensaje = document.getElementById("mensaje");
  const listaProductos = document.getElementById("listaProductos");
  const loader = document.getElementById("loader");

  if (!btnBuscar || !inputBusqueda || !mensaje || !listaProductos) {
    console.error("Faltan elementos en el DOM para la búsqueda");
    return;
  }

  btnBuscar.addEventListener("click", buscarProductos);

  // También permitir la búsqueda al presionar "Enter"
  inputBusqueda.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      buscarProductos();
    }
  });

  async function buscarProductos() {
    const termino = inputBusqueda.value.trim();
    
    // Si está vacío, podríamos cargar todos, pero como ya hay un botón para eso,
    // también funcionaría buscar vacío ?q= que devuelve todos en el server actual
    // u opcionalmente solo alertar. Para ser robustos, pasaremos el término tal cual.

    mensaje.textContent = "Buscando productos...";
    listaProductos.innerHTML = "";

    // Mostrar la animación de carga
    if (loader) loader.style.display = "flex";

    try {
      // Llamada asíncrona enviando el parámetro de búsqueda
      const respuesta = await fetch(`/api/productos?q=${encodeURIComponent(termino)}`);

      if (!respuesta.ok) {
        throw new Error("No se pudo obtener la información de la búsqueda");
      }

      const productos = await respuesta.json();

      if (productos.length === 0) {
        mensaje.textContent = `No se encontraron productos para "${termino}"`;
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
      mensaje.textContent = "Ocurrió un error al buscar los productos";
      console.error(error);
    } finally {
      // Ocultar la animación de carga
      if (loader) loader.style.display = "none";
    }
  }
})();
