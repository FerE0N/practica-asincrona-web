const btnCargar = document.getElementById("btnCargar");
const mensaje = document.getElementById("mensaje");
const listaProductos = document.getElementById("listaProductos");

btnCargar.addEventListener("click", cargarProductos);

async function cargarProductos() {
  mensaje.textContent = "Cargando productos...";
  listaProductos.innerHTML = "";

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

      tarjeta.innerHTML = `
        <h3>${producto.nombre}</h3>
        <p><strong>Precio:</strong> $${producto.precio}</p>
        <p><strong>Categoría:</strong> ${producto.categoria}</p>
      `;

      listaProductos.appendChild(tarjeta);
    });
  } catch (error) {
    mensaje.textContent = "Ocurrió un error al cargar los productos";
    console.error(error);
  }
}
