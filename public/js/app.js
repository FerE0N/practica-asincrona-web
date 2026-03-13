const btnCargar = document.getElementById("btnCargar");
const mensaje = document.getElementById("mensaje");
const listaProductos = document.getElementById("listaProductos");
const loader = document.getElementById("loader");

btnCargar.addEventListener("click", cargarProductos);

async function cargarProductos() {
  mensaje.textContent = "Cargando productos...";
  listaProductos.innerHTML = "";
  
  // Mostrar la animación de carga
  if (loader) loader.style.display = "flex";

  try {
    const respuesta = await fetch("/api/productos");

    if (!respuesta.ok) {
      throw new Error("No se pudo obtener la información");
    }

    const productos = await respuesta.json();

    mensaje.textContent = "Productos cargados correctamente";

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
  } catch (error) {
    mensaje.textContent = "Ocurrió un error al cargar los productos";
    console.error(error);
  } finally {
    // Ocultar la animación de carga, ocurra un error o tenga éxito
    if (loader) loader.style.display = "none";
  }
}
