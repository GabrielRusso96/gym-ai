"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiService = void 0;
const common_1 = require("@nestjs/common");
const cohere_ai_1 = require("cohere-ai");
const prisma_service_1 = require("../prisma/prisma.service");
let AiService = class AiService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async generatePlan(userId, dto) {
        try {
            const userParams = {
                goal: dto.goal,
                experience: dto.experience,
                daysPerWeek: dto.daysPerWeek,
                focusMuscles: dto.focusMuscles,
                availableEquipment: dto.availableEquipment,
                sessionMinutes: dto.sessionMinutes ?? 60,
                injuriesOrLimits: dto.injuriesOrLimits ?? '',
                extra: 'Caso existam musculos de foco, o treino deve abrangir todos os musculos, porém focando nesses citados',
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
            const cohere = new cohere_ai_1.CohereClient({
                token: 'KwZJofEIbQtknsMMNjjijhM9wJcVGBNdRuSMyIMg',
            });
            const response = await cohere.chat({
                model: 'command-a-03-2025',
                message: userPrompt,
            });
            console.log(response.text ?? '');
            const rawText = response.text ?? '';
            const cleaned = rawText.replace(/```json|```/g, '').trim();
            let json;
            try {
                json = JSON.parse(cleaned);
            }
            catch {
                throw new Error('Não foi possível converter a resposta em JSON');
            }
            if (!json?.days || !Array.isArray(json.days)) {
                throw new Error('Formato inesperado do plano');
            }
            const saved = await this.prisma.workoutPlan.create({
                data: {
                    userId,
                    params: userParams,
                    plan: json,
                },
            });
            return saved;
        }
        catch (e) {
            throw new common_1.InternalServerErrorException(e?.message ?? 'Erro ao gerar plano');
        }
    }
    extractJson(text) {
        try {
            const fenced = text.match(/```json([\s\S]*?)```/i);
            const payload = fenced ? fenced[1] : text;
            return JSON.parse(payload.trim());
        }
        catch {
            const idx = text.indexOf('{');
            const last = text.lastIndexOf('}');
            if (idx >= 0 && last > idx) {
                const maybe = text.slice(idx, last + 1);
                try {
                    return JSON.parse(maybe);
                }
                catch { }
            }
            return null;
        }
    }
};
exports.AiService = AiService;
exports.AiService = AiService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AiService);
//# sourceMappingURL=ai.service.js.map