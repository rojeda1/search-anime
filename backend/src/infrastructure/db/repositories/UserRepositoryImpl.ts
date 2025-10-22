import { Repository } from "typeorm";
import { AppDataSource } from "../data-source";
import { UserEntity } from "../entities/UserEntity";
import { UserRepository } from "../../../domain/repositories/UserRepository";
import { User } from "../../../domain/entities/User";

export class UserRepositoryImpl implements UserRepository {
    private ormRepo: Repository<UserEntity>;

    constructor() {
        this.ormRepo = AppDataSource.getRepository(UserEntity);
    }

    async save(user: User): Promise<User> {
        const entity = UserEntity.fromDomain(user);
        const saved = await this.ormRepo.save(entity);
        return saved.toDomain();
    }

    async findByEmail(email: string): Promise<User | null> {
        const entity = await this.ormRepo.findOne({ where: { email }, relations: ["favorites"] });
        return entity ? entity.toDomain() : null;
    }

    async findById(id: number): Promise<User | null> {
        const entity = await this.ormRepo.findOne({ where: { id }, relations: ["favorites"] });
        return entity ? entity.toDomain() : null;
    }
}
