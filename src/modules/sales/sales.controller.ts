import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import type { Request } from 'express';
import { SalesService } from './sales.service.js';
import { CreateSaleDto } from './dto/create-sale.dto.js';

@Controller('sales')
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Post()
  create(
    @Req() request: Request & { user: { sub: string } },
    @Body() createSaleDto: CreateSaleDto,
  ) {
    return this.salesService.create(request.user.sub, createSaleDto);
  }

  @Get()
  findAll(@Req() request: Request & { user: { sub: string } }) {
    return this.salesService.findAll(request.user.sub);
  }
}
