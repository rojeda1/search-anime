interface IUser {
    id: number | null;
    username: string;
    email: string;
    passwordHashed?: string
    withoutPassword(): Omit<this, "passwordHashed" | "withoutPassword">
}

export class User implements IUser {
    constructor(
        public id: number | null,
        public username: string,
        public email: string,
        public passwordHashed: string
    ) { }

    withoutPassword(): Omit<this, "passwordHashed" | "withoutPassword"> {
        const { passwordHashed, withoutPassword, ...rest } = this;
        return rest;
    }
}
