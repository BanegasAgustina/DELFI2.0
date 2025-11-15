console.log("Cargando departamentos...");

document.getElementById("buscar").addEventListener("click", () => {
  setTimeout(async () => {
    try {
      const response = await fetch("js/departamentos.json");
      const data = await response.json();

      const departamentos = data.departamentos;
      const contenedor = document.getElementById("resultados");

      // Limpio resultados anteriores para no acumular tarjetas
      contenedor.innerHTML = '';

      departamentos.forEach(dep => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta-departamento");

        tarjeta.innerHTML = `
          <div class="img-departamento">
            <img class="img-departamentos" src="${dep.imagen || 'https://via.placeholder.com/300x200'}" alt="Foto del departamento">
          </div>
          <p><strong>Nombre:</strong> ${dep.titulo || 'Sin título'}</p>
          <p><strong>Dirección:</strong> ${dep.direccion || 'Sin direccion'}</p>
          <p><strong>Ambientes:</strong> ${dep.ambientes || '-'}</p>
          <p><strong>Precio:</strong> ${dep.precio || 'Consultar'}</p>
          <p><strong>Metros:</strong> ${dep.metros || '-'} m²</p>
          <a class="ver-detalle" href="detalle.html?id=${dep.id}">Ver más</a>
        `;

        contenedor.appendChild(tarjeta);
      });

    } catch (error) {
      console.error("Error al cargar los departamentos:", error);
    }
  }, 20000);
});
