import { Request, Response } from "express";
import { AniListServiceImpl } from "../services/AniListServiceImpl";

const aniService = new AniListServiceImpl();

export class AnimeController {
    static async search(req: Request, res: Response) {
        const q = String(req.query.q || "");
        try {
            const results = await aniService.search(q);
            return res.json(results);
        } catch (err: any) {
            return res.status(500).json({ message: err.message });
        }
    }

    static async getById(req: Request, res: Response) {
        const id = Number(req.params.id);
        try {
            const result = await aniService.getAnimeById(id);
            return res.json(result);
        } catch (err: any) {
            return res.status(500).json({ message: err.message });
        }
    }

    static async popular(req: Request, res: Response) {
        try {
            const data = await aniService.getPopular();
            return res.json(data);
        } catch (err: any) {
            return res.status(500).json({ message: err.message });
        }
    }
}
