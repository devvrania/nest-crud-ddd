import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { IUserRepository } from '@domain/user/repositories/user.repository.interface';
import { UserResponseDto } from '../dto/user-response.dto';

@Injectable()
export class GetUserUseCase {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(id: string): Promise<UserResponseDto> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return this.toResponseDto(user);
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
