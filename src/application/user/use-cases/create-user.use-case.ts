import { Injectable, ConflictException, Inject } from '@nestjs/common';
import { IUserRepository } from '@domain/user/repositories/user.repository.interface';
import { User } from '@domain/user/entities/user.entity';
import { Email } from '@domain/user/value-objects/email.value-object';
import { CreateUserDto } from '../dto/create-user.dto';
import { UserResponseDto } from '../dto/user-response.dto';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    const email = new Email(createUserDto.email);

    // Check if user with email already exists
    const existingUser = await this.userRepository.findByEmail(email.toString());
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Create domain entity
    const user = User.create({
      email,
      firstName: createUserDto.firstName,
      lastName: createUserDto.lastName,
    });

    // Save to repository
    const savedUser = await this.userRepository.save(user);

    // Return DTO
    return this.toResponseDto(savedUser);
  }

  private toResponseDto(user: User): UserResponseDto {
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
