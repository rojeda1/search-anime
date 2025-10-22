import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { UserRepositoryImpl } from "../db/repositories/UserRepositoryImpl";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";
const userRepo = new UserRepositoryImpl();

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).json({ message: "No token" });

    const token = auth.split(" ")[1];
    try {
        const decoded: any = jwt.verify(token, JWT_SECRET);
        const user = await userRepo.findById(decoded.id);
        if (!user) return res.status(401).json({ message: "Invalid token" });
        (req as any).user = user;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid token" });
    }
}
