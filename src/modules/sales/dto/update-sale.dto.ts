import { PartialType } from '@nestjs/swagger';
import { CreateSaleDto } from './create-sale.dto.js';

export class UpdateSaleDto extends PartialType(CreateSaleDto) {}
