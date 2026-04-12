import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaOrmModule } from './orm/prisma-orm.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaOrmModule,
    AuthModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
