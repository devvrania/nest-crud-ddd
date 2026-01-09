import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { UserInfrastructureModule } from './user/user.infrastructure.module';

@Module({
  imports: [DatabaseModule, UserInfrastructureModule],
  exports: [UserInfrastructureModule],
})
export class InfrastructureModule {}
