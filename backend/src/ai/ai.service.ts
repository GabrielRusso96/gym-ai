import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CohereClient } from 'cohere-ai';
import { GenerateWorkoutDto } from './dto/generate-workout.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { GenerateDietDto } from './dto/generate-diet.dto';

@Injectable()
export class AiService {
  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {}

  async generatePlan(userId: string, dto: GenerateWorkoutDto) {
    try {
      const userParams = {
        goal: dto.goal,
        experience: dto.experience,
        daysPerWeek: dto.daysPerWeek,
        focusMuscles: dto.focusMuscles,
        availableEquipment: dto.availableEquipment,
        sessionMinutes: dto.sessionMinutes ?? 60,
        injuriesOrLimits: dto.injuriesOrLimits ?? '',
        extra:
          'Caso existam musculos de foco, o treino deve abrangir todos os musculos, porém focando nesses citados',
      };

      const userPrompt = `
        Preferências do usuário:
        ${JSON.stringify(userParams, null, 2)}

        Gere um treino de academia e retorne **apenas JSON** no formato:

        {
          "title": "Plano de X dias para OBJETIVO",
          "notes": "instruções gerais / aquecimento / alongamento / progressão",
          "days": [
            {
              "day": 1,
              "focus": "ex: Peito + Tríceps",
              "exercises": [
                { "name":"Supino reto com barra", "sets":4, "reps":"8-10", "restSec":90, "tempo":"2-0-2", "equipment":"barra" }
              ],
              "finisher": "opcional: hiit/abs/cárdio leve"
            }
          ],
          "weeklyProgression": "como progredir nas próximas semanas"
        }
      `;

      const rawText = await this.makeCohereCall(userPrompt);
      const cleaned = rawText.replace(/```json|```/g, '').trim();

      let json: any;
      try {
        json = JSON.parse(cleaned);
      } catch {
        throw new Error('Não foi possível converter a resposta em JSON');
      }

      if (!json?.days || !Array.isArray(json.days)) {
        throw new Error('Formato inesperado do plano');
      }

      // salvar no banco
      const saved = await this.prisma.workoutPlan.create({
        data: {
          userId,
          params: userParams as any,
          plan: json,
        },
      });

      return saved;
    } catch (e: any) {
      throw new InternalServerErrorException(
        e?.message ?? 'Erro ao gerar plano',
      );
    }
  }

  async generateDiet(userId: string, dto: GenerateDietDto) {
    try {
      const userParams = {
        goal: dto.goal,
        height: dto.height,
        weight: dto.weight,
        foodRestrictions: dto.foodRestrictions,
      };

      const userPrompt = `
        Preferências do usuário:
        ${JSON.stringify(userParams, null, 2)}

        Gere uma dieta e retorne **apenas JSON** no formato:

        {
          "title": "Dieta para OBJETIVO",
          "meals": [
            {
              "type": "Café da manhã",
              "Cardápio": [
                {
                  "Carboidratos": [{
                    "name": "Arroz",
                    "amount": "100g",
                    "substitutos": ["Arroz integral", "Arroz branco"],
                  }]
                  "Proteínas": [{
                    "name": "Peito de frango",
                    "amount": "100g",
                    "substitutos": ["Ovo", "Peixe"],
                  }]
                }
              ],
            }
          ],
        }
      `;

      const rawText = await this.makeCohereCall(userPrompt);
      const cleaned = rawText.replace(/```json|```/g, '').trim();

      let json: any;
      try {
        json = JSON.parse(cleaned);
      } catch {
        throw new Error('Não foi possível converter a resposta em JSON');
      }

      if (!json?.days || !Array.isArray(json.days)) {
        throw new Error('Formato inesperado da dieta');
      }

      const saved = await this.prisma.dietPlan.create({
        data: {
          userId,
          params: userParams as any,
          diet: json,
        },
      });

      return saved;
    } catch (e: any) {
      throw new InternalServerErrorException(
        e?.message ?? 'Erro ao gerar dieta',
      );
    }
  }

  private makeCohereCall = async (userPrompt: string): Promise<string> => {
    const cohere = new CohereClient({
      token: this.configService.get<string>('COHERE_API_KEY'),
    });

    const response = await cohere.chat({
      model: 'command-a-03-2025',
      message: userPrompt,
    });

    console.log(response.text ?? '');

    return response.text ?? '';
  };

  // Extrai JSON mesmo se vier entre ```json ... ```
  private extractJson(text: string) {
    try {
      const fenced = text.match(/```json([\s\S]*?)```/i);
      const payload = fenced ? fenced[1] : text;
      return JSON.parse(payload.trim());
    } catch {
      // fallback: tenta achar primeiro { ... }
      const idx = text.indexOf('{');
      const last = text.lastIndexOf('}');
      if (idx >= 0 && last > idx) {
        const maybe = text.slice(idx, last + 1);
        try {
          return JSON.parse(maybe);
        } catch {}
      }
      return null;
    }
  }
}
