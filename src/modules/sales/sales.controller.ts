import { Body, Controller, Req } from '@nestjs/common';
import type { Request } from 'express';
import { SalesService } from './sales.service.js';
import { CreateSaleDto } from './dto/create-sale.dto.js';
import { SalesPost } from '../../swagger/decorators/sales/sales-post.js';
import { SalesGet } from '../../swagger/decorators/sales/sales-get.js';

@Controller('sales')
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @SalesPost()
  create(
    @Req() request: Request & { user: { sub: string } },
    @Body() createSaleDto: CreateSaleDto,
  ) {
    return this.salesService.create(request.user.sub, createSaleDto);
  }

  @SalesGet()
  findAll(@Req() request: Request & { user: { sub: string } }) {
    return this.salesService.findAll(request.user.sub);
  }
}
