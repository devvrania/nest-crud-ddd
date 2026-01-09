import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './persistence/user.entity';
import { UserRepository } from './repositories/user.repository';
import { IUserRepository } from '@domain/user/repositories/user.repository.interface';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  providers: [
    {
      provide: 'IUserRepository',
      useClass: UserRepository,
    },
    UserRepository,
  ],
  exports: ['IUserRepository', UserRepository],
})
export class UserInfrastructureModule {}
