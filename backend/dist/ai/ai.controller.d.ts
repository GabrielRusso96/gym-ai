import { AiService } from './ai.service';
import { GenerateWorkoutDto } from './dto/generate-workout.dto';
export declare class AiController {
    private ai;
    constructor(ai: AiService);
    generate(req: any, dto: GenerateWorkoutDto): Promise<{
        params: import("prisma/generated/prisma/runtime/library").JsonValue;
        id: string;
        createdAt: Date;
        plan: import("prisma/generated/prisma/runtime/library").JsonValue;
        userId: string;
    }>;
}
