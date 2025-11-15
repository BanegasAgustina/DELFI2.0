document.getElementById("buscar").addEventListener("click", async () => {
    const datos = {
        personas: document.getElementById("personas").value,
        presupuesto: document.getElementById("presupuesto").value,
        balcon: document.getElementById("balcon").value,
        nuevo: document.getElementById("nuevo").value,
        mascotas: document.getElementById("mascotas").value,
        cochera: document.getElementById("cochera").value,
        ascensor: document.getElementById("ascensor").value
    };

    try {
        const response = await fetch("/api/datos", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        const resultado = await response.json();
        console.log("Respuesta del servidor:", resultado);

    } catch (error) {
        console.error("Error al enviar datos al servidor:", error);
    }
});
