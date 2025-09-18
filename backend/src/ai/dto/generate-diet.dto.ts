import { IsOptional, IsString } from 'class-validator';

export class GenerateDietDto {
  @IsString()
  goal: string; // "hipertrofia", "emagrecimento", "força", etc.

  @IsOptional()
  @IsString()
  height: string;

  @IsOptional()
  @IsString()
  weight: string;

  @IsOptional()
  @IsString()
  foodRestrictions: string;
}
