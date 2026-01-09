import { Injectable, Inject } from '@nestjs/common';
import { IUserRepository } from '@domain/user/repositories/user.repository.interface';
import { UserResponseDto } from '../dto/user-response.dto';

@Injectable()
export class GetAllUsersUseCase {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(): Promise<UserResponseDto[]> {
    const users = await this.userRepository.findAll();

    return users.map((user) => this.toResponseDto(user));
  }

  private toResponseDto(user: any): UserResponseDto {
    return new UserResponseDto(
      user.id,
      user.email.toString(),
      user.firstName,
      user.lastName,
      user.fullName,
      user.isActive,
      user.createdAt,
      user.updatedAt,
    );
  }
}
