import { Router } from "express";
import { FavoriteController } from "../controllers/FavoriteController";
import { authMiddleware } from "../middlewares/authMiddleware";

const r = Router();
r.get("/", authMiddleware, FavoriteController.list);
r.post("/", authMiddleware, FavoriteController.add);
r.delete("/:animeId", authMiddleware, FavoriteController.remove);
r.get("/:animeId/check", authMiddleware, FavoriteController.check);
export default r;
