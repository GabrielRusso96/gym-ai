import {
  IsInt,
  IsOptional,
  IsString,
  Min,
  Max,
  IsArray,
} from 'class-validator';

export class GenerateWorkoutDto {
  @IsString()
  goal: string; // "hipertrofia", "emagrecimento", "força", etc.

  @IsString()
  experience: string; // "iniciante", "intermediário", "avançado"

  @IsInt()
  @Min(1)
  @Max(7)
  daysPerWeek: number;

  @IsArray()
  @IsString({ each: true })
  focusMuscles: string[]; // ["peito","costas","pernas"...]

  @IsArray()
  @IsString({ each: true })
  availableEquipment: string[]; // ["halteres","máquinas","banco"]

  @IsOptional()
  @IsInt()
  @Min(20)
  @Max(120)
  sessionMinutes?: number;

  @IsOptional()
  @IsString()
  injuriesOrLimits?: string; // “dor no ombro direito…”
}
