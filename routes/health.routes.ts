import { Router } from "express";

const routes = Router();

routes.get("/health", (_req, res) => {
  const time = new Date().toLocaleTimeString();
  res.status(200).json({ status: "ok", time });
});

export default routes;
