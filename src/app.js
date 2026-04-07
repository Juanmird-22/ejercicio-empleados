import express from "express";
import empleadoRoutes from "./infrastructure/routes/empleadoRoutes.js";
import departamentoRoutes from "./infrastructure/routes/departamentoRoutes.js";
import { empleadoController, departamentoController } from "./infrastructure/config/container.js";

const app = express();

app.use(express.json());

app.use("/api", empleadoRoutes(empleadoController));
app.use("/api", departamentoRoutes(departamentoController));

export default app;

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API de empleados funcionando correctamente',
    rutas: {
      empleados: '/api/empleados',
      departamentos: '/api/departamentos'
    }
  });
});
