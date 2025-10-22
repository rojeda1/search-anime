import { DataSource } from "typeorm";
import { UserEntity } from "./entities/UserEntity";
import { FavoriteEntity } from "./entities/FavoriteEntity";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 5432),
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    database: process.env.DB_NAME || "anime_db",
    synchronize: true, // dev only; in prod usar migrations
    logging: false,
    entities: [UserEntity, FavoriteEntity]
});

export const initDB = async () => {
    await AppDataSource.initialize();
    console.log("✅ Database initialized");
};
