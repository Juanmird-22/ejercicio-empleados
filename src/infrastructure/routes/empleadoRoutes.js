import { Router } from "express";

export default function empleadoRoutes(controller) {
  const router = Router();

  router.post("/empleados", (req, res) => controller.create(req, res));
  router.get("/empleados", (req, res) => controller.getAll(req, res));

  return router;
}
