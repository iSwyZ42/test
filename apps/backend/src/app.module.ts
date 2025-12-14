import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';
import { HealthController } from './health/health.controller';
import { HealthService } from './health/health.service';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PaymentsModule } from './payments/payments.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    
    // Database
    DatabaseModule,
    
    // Rate limiting
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => [
        {
          name: 'short',
          ttl: config.get('RATE_LIMIT_WINDOW_MS', 900000), // 15 minutes
          limit: config.get('RATE_LIMIT_MAX_REQUESTS', 100),
        },
      ],
    }),
    
    // Feature modules
    AuthModule,
    UsersModule,
    PaymentsModule,
  ],
  controllers: [HealthController],
  providers: [HealthService],
})
export class AppModule {}
