import { Router } from "express";

const router = Router();
const startedAt = Date.now();

router.get("/", (req, res) => {
  res.json({
    status: "ok",
    uptimeSeconds: Math.round((Date.now() - startedAt) / 1000),
    timestamp: new Date().toISOString(),
  });
});

export default router;