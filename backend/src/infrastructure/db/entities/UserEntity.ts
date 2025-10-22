import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn } from "typeorm";
import { FavoriteEntity } from "./FavoriteEntity";
import { User } from "../../../domain/entities/User";

@Entity("users")
export class UserEntity {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ unique: true })
    username!: string;

    @Column({ unique: true })
    email!: string;

    @Column({ name: "password_hash" })
    passwordHash!: string;

    @CreateDateColumn({ name: "created_at" })
    createdAt!: Date;

    @OneToMany(() => FavoriteEntity, (fav) => fav.user, { cascade: true })
    favorites!: FavoriteEntity[];

    static fromDomain(user: User): UserEntity {
        const entity = new UserEntity();
        if (user.id) entity.id = user.id;
        entity.username = user.username;
        entity.email = user.email;
        entity.passwordHash = user.passwordHashed;
        return entity;
    }

    toDomain() {
        return new (require("../../../domain/entities/User").User)(
            this.id,
            this.username,
            this.email,
            this.passwordHash
        );
    }

    withoutPassword(): Omit<this, "passwordHash" | "withoutPassword"> {
        const { passwordHash, withoutPassword, ...rest } = this as any;
        return rest;
    }
}
