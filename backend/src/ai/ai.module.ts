import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  imports: [
    ThrottlerModule.forRoot([ { ttl: 60, limit: 10 } ]), // 10 req/min por IP
  ],
  controllers: [AiController],
  providers: [AiService, PrismaService],
})
export class AiModule {}
