import { Injectable, NotFoundException, ConflictException, Inject } from '@nestjs/common';
import { IUserRepository } from '@domain/user/repositories/user.repository.interface';
import { Email } from '@domain/user/value-objects/email.value-object';
import { UpdateUserDto } from '../dto/update-user.dto';
import { UserResponseDto } from '../dto/user-response.dto';

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject('IUserRepository')
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(id: string, updateUserDto: UpdateUserDto): Promise<UserResponseDto> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Check if email is being updated and if it's already taken
    if (updateUserDto.email) {
      const email = new Email(updateUserDto.email);
      const existingUser = await this.userRepository.findByEmail(email.toString());
      if (existingUser && existingUser.id !== id) {
        throw new ConflictException('User with this email already exists');
      }
      user.updateEmail(email);
    }

    // Update fields
    if (updateUserDto.firstName) {
      user.updateFirstName(updateUserDto.firstName);
    }

    if (updateUserDto.lastName) {
      user.updateLastName(updateUserDto.lastName);
    }

    if (updateUserDto.isActive !== undefined) {
      if (updateUserDto.isActive) {
        user.activate();
      } else {
        user.deactivate();
      }
    }

    const updatedUser = await this.userRepository.update(id, user);

    return this.toResponseDto(updatedUser);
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
