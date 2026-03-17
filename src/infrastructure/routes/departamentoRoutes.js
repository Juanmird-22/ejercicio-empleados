import { Router } from "express";

export default function departamentoRoutes(controller) {
  const router = Router();

  router.post("/departamentos", (req, res) => controller.create(req, res));
  router.get("/departamentos", (req, res) => controller.getAll(req, res));

  return router;
}
