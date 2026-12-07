import { Injectable } from '@nestjs/common';
import { CreateTableCommand, DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  PutCommand,
  QueryCommand,
} from '@aws-sdk/lib-dynamodb';
import { randomUUID } from 'node:crypto';
import { CreateSaleDto } from '../../../modules/sales/dto/create-sale.dto.js';

export type SaleDocument = CreateSaleDto & {
  id: string;
  user_id: string;
  closed_at: string;
};

@Injectable()
export class DynamoDbSalesService {
  private readonly sales_table_name = process.env.DYNAMODB_SALES_TABLE;
  private readonly client = new DynamoDBClient({
    region: process.env.AWS_DEFAULT_REGION,
    endpoint: process.env.DYNAMODB_ENDPOINT,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? 'test',
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? 'test',
    },
  });
  private readonly documentClient = DynamoDBDocumentClient.from(this.client);
  private tableReady?: Promise<void>;

  async create(userId: string, sale: CreateSaleDto): Promise<boolean> {
    await this.ensureTable();
    const document: SaleDocument = {
      ...sale,
      id: randomUUID(),
      user_id: userId,
      date: sale.date ?? new Date().toISOString().slice(0, 10),
      closed_at: new Date().toISOString(),
    };
    await this.documentClient.send(
      new PutCommand({ TableName: this.sales_table_name, Item: document }),
    );
    return true;
  }

  async findAllByUser(userId: string): Promise<SaleDocument[]> {
    await this.ensureTable();
    const result = await this.documentClient.send(
      new QueryCommand({
        TableName: this.sales_table_name,
        KeyConditionExpression: '#userId = :userId',
        ExpressionAttributeNames: { '#userId': 'user_id' },
        ExpressionAttributeValues: { ':userId': userId },
        ScanIndexForward: false,
      }),
    );

    return (result.Items ?? []) as SaleDocument[];
  }

  private async ensureTable() {
    if (!this.tableReady) this.tableReady = this.createTableIfNeeded();
    return this.tableReady;
  }

  private async createTableIfNeeded() {
    try {
      await this.client.send(
        new CreateTableCommand({
          TableName: this.sales_table_name,
          KeySchema: [
            { AttributeName: 'user_id', KeyType: 'HASH' },
            { AttributeName: 'id', KeyType: 'RANGE' },
          ],
          AttributeDefinitions: [
            { AttributeName: 'user_id', AttributeType: 'S' },
            { AttributeName: 'id', AttributeType: 'S' },
          ],
          BillingMode: 'PAY_PER_REQUEST',
        }),
      );
    } catch (error) {
      if ((error as { name?: string }).name !== 'ResourceInUseException') {
        throw error;
      }
    }
  }
}
