import { Router } from "express";
import infoRoutes from "./v1.routes.js";

const router = Router();

router.use("/info", infoRoutes);

export default router;
