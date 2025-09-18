import { GenerateWorkoutDto } from './dto/generate-workout.dto';
import { PrismaService } from 'src/prisma/prisma.service';
export declare class AiService {
    private prisma;
    constructor(prisma: PrismaService);
    generatePlan(userId: string, dto: GenerateWorkoutDto): Promise<{
        params: import("prisma/generated/prisma/runtime/library").JsonValue;
        id: string;
        createdAt: Date;
        plan: import("prisma/generated/prisma/runtime/library").JsonValue;
        userId: string;
    }>;
    private extractJson;
}
