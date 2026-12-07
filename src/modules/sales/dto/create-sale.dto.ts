import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateSaleDto {
  @IsOptional()
  @IsString()
  date?: string;

  @IsOptional()
  @IsString()
  coworkers: string;

  @IsNotEmpty()
  @IsArray()
  @IsObject({ each: true })
  products!: Record<string, unknown>[];

  @IsNotEmpty()
  @IsNumber()
  total: number;

  @IsNotEmpty()
  @IsNumber()
  total_items: number;
}
