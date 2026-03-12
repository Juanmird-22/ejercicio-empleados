import express from "express";
import empleadoRoutes from "./infrastructure/routes/empleadoRoutes.js";
import { empleadoController } from "./infrastructure/config/container.js";

const app = express();
app.use(express.json());

app.use("/api", empleadoRoutes(empleadoController));

export default app;
