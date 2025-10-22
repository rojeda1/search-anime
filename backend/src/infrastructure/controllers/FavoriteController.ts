import { Request, Response } from "express";
import { AppDataSource } from "../db/data-source";
import { FavoriteEntity } from "../db/entities/FavoriteEntity";
import { UserEntity } from "../db/entities/UserEntity";

export class FavoriteController {
    static async list(req: Request, res: Response) {
        const user = (req as any).user;
        const favRepo = AppDataSource.getRepository(FavoriteEntity);
        const items = await favRepo.find({ where: { user: { id: user.id } } });
        return res.json(items);
    }

    static async add(req: Request, res: Response) {
        const user = (req as any).user;
        const { animeId, animeTitle, animeCoverImage } = req.body;
        const favRepo = AppDataSource.getRepository(FavoriteEntity);
        const userRepo = AppDataSource.getRepository(UserEntity);
        const userEntity = await userRepo.findOne({ where: { id: user.id } });
        const fav = favRepo.create({ animeId, animeTitle, animeCoverImage, user: userEntity! });
        const saved = await favRepo.save(fav);
        return res.status(201).json(saved);
    }

    static async remove(req: Request, res: Response) {
        const user = (req as any).user;
        const animeId = Number(req.params.animeId);
        const favRepo = AppDataSource.getRepository(FavoriteEntity);
        await favRepo.delete({ animeId, user: { id: user.id } } as any);
        return res.json({ message: "deleted" });
    }

    static async check(req: Request, res: Response) {
        const user = (req as any).user;
        const animeId = Number(req.params.animeId);
        const favRepo = AppDataSource.getRepository(FavoriteEntity);
        const found = await favRepo.findOne({ where: { animeId, user: { id: user.id } } as any });
        return res.json({ isFavorite: !!found });
    }
}
