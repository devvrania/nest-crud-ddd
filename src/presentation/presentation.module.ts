import { Module } from '@nestjs/common';
import { UserController } from './user/user.controller';
import { UserApplicationModule } from '@application/user/user.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [UserApplicationModule, HealthModule],
  controllers: [UserController],
})
export class PresentationModule {}
