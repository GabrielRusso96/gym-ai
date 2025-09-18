import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { User } from 'prisma/generated/prisma';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(name: string, email: string, password: string): Promise<User>;
    findByEmail(email: string): Promise<{
        name: string;
        id: string;
        email: string;
        password: string;
        createdAt: Date;
    } | null>;
    findAll(): import("prisma/generated/prisma").Prisma.PrismaPromise<{
        name: string;
        id: string;
        email: string;
        password: string;
        createdAt: Date;
    }[]>;
    findOne(id: number): string;
    update(id: number, updateUserDto: UpdateUserDto): string;
    remove(id: number): string;
}
