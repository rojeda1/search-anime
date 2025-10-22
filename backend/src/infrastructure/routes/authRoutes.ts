import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { authMiddleware } from "../middlewares/authMiddleware";

const r = Router();
r.post("/register", AuthController.register);
r.post("/login", AuthController.login);
r.get("/profile", authMiddleware, AuthController.profile);
export default r;
