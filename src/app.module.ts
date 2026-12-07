import { Module } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module.js';
import { UserProductsModule } from './modules/user_products/user_products.module.js';
import { AuthModule } from './modules/auth/auth.module.js';

@Module({
  imports: [UsersModule, UserProductsModule, AuthModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
