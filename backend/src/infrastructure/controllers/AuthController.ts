import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { UserRepositoryImpl } from "../db/repositories/UserRepositoryImpl";
import { User } from "../../domain/entities/User";

const userRepo = new UserRepositoryImpl();
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export class AuthController {
    static async register(req: Request, res: Response) {
        const { username, email, password } = req.body;
        if (!username || !email || !password) return res.status(400).json({ message: "Missing fields" });

        const existing = await userRepo.findByEmail(email);
        if (existing) return res.status(400).json({ message: "Email exists" });

        const hash = await bcrypt.hash(password, 10);
        const user = new User(null, username, email, hash);
        const saved = await userRepo.save(user);
        return res.status(201).json(saved.withoutPassword ? saved.withoutPassword() : saved);
    }

    static async login(req: Request, res: Response) {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ message: "Missing fields" });

        // need raw entity to get hash
        const repo = (userRepo as any).ormRepo;
        const entity = await repo.findOne({ where: { email } });
        if (!entity) return res.status(404).json({ message: "User not found" });

        const isValid = await bcrypt.compare(password, entity.passwordHash);
        if (!isValid) return res.status(401).json({ message: "Invalid credentials" });

        const token = jwt.sign({ id: entity.id }, JWT_SECRET, { expiresIn: "1d" });
        const userDomain = entity.toDomain();
        return res.json({ token, user: userDomain.withoutPassword ? userDomain.withoutPassword() : userDomain });
    }

    static async profile(req: Request, res: Response) {
        const user = (req as any).user;
        return res.json(user);
    }
}
