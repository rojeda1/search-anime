import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from "typeorm";
import { UserEntity } from "./UserEntity";

@Entity("favorites")
export class FavoriteEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    animeId!: number;

    @Column()
    animeTitle!: string;

    @Column()
    animeCoverImage!: string;

    @CreateDateColumn({ name: "added_at" })
    addedAt!: Date;

    @ManyToOne(() => UserEntity, (user) => user.favorites, { onDelete: "CASCADE" })
    user!: UserEntity;
}
