import { Router } from "express";
import { AnimeController } from "../controllers/AnimeController";

const r = Router();
r.get("/search", AnimeController.search);
r.get("/popular", AnimeController.popular);
r.get("/:id", AnimeController.getById);
export default r;
