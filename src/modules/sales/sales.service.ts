import { Injectable } from '@nestjs/common';
import { CreateSaleDto } from './dto/create-sale.dto.js';
import { DynamoDbSalesService } from '../../services/aws/dynamodb/dynamodb.sales.service.js';

@Injectable()
export class SalesService {
  constructor(private readonly dynamoDbSales: DynamoDbSalesService) {}

  create(userId: string, createSaleDto: CreateSaleDto) {
    return this.dynamoDbSales.create(userId, createSaleDto);
  }

  findAll(userId: string) {
    return this.dynamoDbSales.findAllByUser(userId);
  }
}
