import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(body: {
        name: string;
        email: string;
        password: string;
    }): Promise<{
        name: string;
        id: string;
        email: string;
        password: string;
        createdAt: Date;
    }>;
    findAll(): import("prisma/generated/prisma").Prisma.PrismaPromise<{
        name: string;
        id: string;
        email: string;
        password: string;
        createdAt: Date;
    }[]>;
    findOne(id: string): string;
    update(id: string, updateUserDto: UpdateUserDto): string;
    remove(id: string): string;
}
