function obtenerParametroURL(nombre) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(nombre);
  }
  
  async function mostrarDetalle() {
    const id = obtenerParametroURL("id");
  
    try {
      const response = await fetch("js/departamentos.json");
      const data = await response.json();
  
      const departamento = data.departamentos.find(dep => dep.id == id);
  
      const contenedor = document.getElementById("detalle");
  
      if (!departamento) {
        contenedor.innerHTML = "<p>Departamento no encontrado.</p>";
        return;
      }
  
      contenedor.innerHTML = `
        <h2>${departamento.titulo || "Sin título"}</h2>
        <img src="${departamento.imagen || 'https://via.placeholder.com/600x400'}" alt="Imagen del departamento" />
        <p><strong>Dirección:</strong> ${departamento.direccion || "Sin dirección"}</p>
        <p><strong>Ambientes:</strong> ${departamento.ambientes || "-"}</p>
        <p><strong>Metros:</strong> ${departamento.metros || "-"} m²</p>
        <p><strong>Precio:</strong> ${departamento.precio || "Consultar"}</p>
        <a href="${departamento.detalle_url}" target="_blank">Ver en sitio original</a>
      `;
    } catch (error) {
      console.error("Error al cargar el detalle:", error);
      document.getElementById("detalle").innerHTML = "<p>Error al cargar los datos.</p>";
    }
  }
  
  mostrarDetalle();
  