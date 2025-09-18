import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { AiService } from './ai.service';
import { GenerateWorkoutDto } from './dto/generate-workout.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { GenerateDietDto } from './dto/generate-diet.dto';

interface AuthenticatedRequest extends Request {
  user: {
    sub: string;
  };
}

@Controller('ai')
export class AiController {
  constructor(private ai: AiService) {}

  @UseGuards(JwtAuthGuard)
  @Throttle({ default: { ttl: 60, limit: 5 } })
  @Post('generate-workout')
  async generateWorkout(
    @Req() req: AuthenticatedRequest,
    @Body() dto: GenerateWorkoutDto,
  ) {
    const userId = req.user.sub;
    return this.ai.generatePlan(userId, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Throttle({ default: { ttl: 60, limit: 5 } })
  @Post('generate-diet')
  async generateDiet(
    @Req() req: AuthenticatedRequest,
    @Body() dto: GenerateDietDto,
  ) {
    const userId = req.user.sub;
    return this.ai.generateDiet(userId, dto);
  }
}
