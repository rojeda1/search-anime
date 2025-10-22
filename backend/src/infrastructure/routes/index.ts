import { Router } from "express";
import authRoutes from "./authRoutes";
import favoritesRoutes from "./favoritesRoutes";
import animeRoutes from "./animeRoutes";

const router = Router();
router.use("/auth", authRoutes);
router.use("/favorites", favoritesRoutes);
router.use("/anime", animeRoutes);

export default router;
