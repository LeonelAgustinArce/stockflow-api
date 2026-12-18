import express from "express";

const app = express();

// Permite recibir y procesar JSON
app.use(express.json());

// Ruta inicial
app.get("/", (req, res) => {
  res.json({
    message: "Bienvenido a StockFlow API, ponte comodo y explora nuestros productos",
    status: "API funcionando correctamente"
  });
});

export default app;