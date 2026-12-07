import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { UsersModule } from './modules/users/users.module.js';
import { UserProductsModule } from './modules/user_products/user_products.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { AuthGuard } from './modules/auth/auth.guard.js';
import { SalesModule } from './modules/sales/sales.module.js';

@Module({
  imports: [UsersModule, UserProductsModule, AuthModule, SalesModule],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule {}
