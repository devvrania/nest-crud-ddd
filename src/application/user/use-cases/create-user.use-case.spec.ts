import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException } from '@nestjs/common';
import { CreateUserUseCase } from './create-user.use-case';
import { IUserRepository } from '@domain/user/repositories/user.repository.interface';
import { User } from '@domain/user/entities/user.entity';
import { Email } from '@domain/user/value-objects/email.value-object';

describe('CreateUserUseCase', () => {
  let useCase: CreateUserUseCase;
  let repository: jest.Mocked<IUserRepository>;

  beforeEach(async () => {
    const mockRepository = {
      findById: jest.fn(),
      findByEmail: jest.fn(),
      findAll: jest.fn(),
      save: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      exists: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateUserUseCase,
        {
          provide: 'IUserRepository',
          useValue: mockRepository,
        },
      ],
    }).compile();

    useCase = module.get<CreateUserUseCase>(CreateUserUseCase);
    repository = module.get('IUserRepository');
  });

  it('should be defined', () => {
    expect(useCase).toBeDefined();
  });

  it('should create a user successfully', async () => {
    const createUserDto = {
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe',
    };

    repository.findByEmail.mockResolvedValue(null);
    repository.save.mockImplementation(async (user: User) => user);

    const result = await useCase.execute(createUserDto);

    expect(result).toBeDefined();
    expect(result.email).toBe(createUserDto.email);
    expect(result.firstName).toBe(createUserDto.firstName);
    expect(result.lastName).toBe(createUserDto.lastName);
    expect(repository.findByEmail).toHaveBeenCalledWith(createUserDto.email);
    expect(repository.save).toHaveBeenCalled();
  });

  it('should throw ConflictException if email already exists', async () => {
    const createUserDto = {
      email: 'existing@example.com',
      firstName: 'John',
      lastName: 'Doe',
    };

    const existingUser = User.create({
      email: new Email('existing@example.com'),
      firstName: 'Jane',
      lastName: 'Smith',
    });

    repository.findByEmail.mockResolvedValue(existingUser);

    await expect(useCase.execute(createUserDto)).rejects.toThrow(
      ConflictException,
    );
    expect(repository.save).not.toHaveBeenCalled();
  });
});
