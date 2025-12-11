import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from '../../../src/core/database/database.module';
import { UserModule } from './user/user.module';
import databaseConfig from '../../../src/core/config/database.config';
import jwtConfig from '../../../src/core/config/jwt.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig, jwtConfig],
    }),
    DatabaseModule,
    UserModule,
  ],
})
export class AuthenticationModule {}