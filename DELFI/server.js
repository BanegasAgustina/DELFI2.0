const express = require("express");
const path = require("path");
const { spawn } = require("child_process");

const app = express();
const port = 3001;

// Middleware para interpretar JSON y servir archivos estáticos
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Ruta principal
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Ruta que recibe datos desde el frontend
app.post("/api/datos", (req, res) => {
    try {
        const datosFrontend = req.body;

        // Filtrar y transformar datos
        const datosFiltrados = [
            datosFrontend.personas ? parseInt(datosFrontend.personas) : "",
            datosFrontend.presupuesto ? parseInt(datosFrontend.presupuesto) : "",
            ...["balcon", "nuevo", "mascotas", "cochera", "ascensor"]
                .map(key => datosFrontend[key] !== "No importa" ? datosFrontend[key] : "")
        ];

        const args = datosFiltrados.map(d => (d !== null && d !== undefined ? d.toString() : ""));

        // Ruta al script Python
        const scriptPath = path.join(__dirname, "api", "api.py");

        // Ejecutar el script con argumentos
        const python = spawn("python", [scriptPath, ...args]);

        // Solo mostramos en consola lo que devuelve (no lo enviamos al frontend)
        python.stdout.on("data", (data) => {
            console.log("Python dice:", data.toString());
        });

        python.stderr.on("data", (data) => {
            console.error("Error desde Python:", data.toString());
        });

        python.on("close", (code) => {
            console.log("Python finalizó con código", code);
        });

        // Respondemos inmediatamente al frontend
        res.json({ success: true, message: "Script Python ejecutado correctamente" });

    } catch (error) {
        console.error("Error en el servidor:", error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
