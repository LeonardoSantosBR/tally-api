import { Module } from '@nestjs/common';
import { SalesService } from './sales.service.js';
import { SalesController } from './sales.controller.js';
import { DynamoDbSalesService } from '../../services/aws/dynamodb/dynamodb.sales.service.js';

@Module({
  controllers: [SalesController],
  providers: [SalesService, DynamoDbSalesService],
})
export class SalesModule {}
