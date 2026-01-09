import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { IUserRepository } from '@domain/user/repositories/user.repository.interface';
import { User } from '@domain/user/entities/user.entity';
import { Email } from '@domain/user/value-objects/email.value-object';
import { UserEntity } from '../persistence/user.entity';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly typeOrmRepository: Repository<UserEntity>,
  ) {}

  async findById(id: string): Promise<User | null> {
    const userEntity = await this.typeOrmRepository.findOne({ where: { id } });
    return userEntity ? this.toDomain(userEntity) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const userEntity = await this.typeOrmRepository.findOne({
      where: { email: email.toLowerCase() },
    });
    return userEntity ? this.toDomain(userEntity) : null;
  }

  async findAll(): Promise<User[]> {
    const userEntities = await this.typeOrmRepository.find();
    return userEntities.map((entity) => this.toDomain(entity));
  }

  async save(user: User): Promise<User> {
    const userEntity = this.toPersistence(user, false);
    const savedEntity = await this.typeOrmRepository.save(userEntity);
    return this.toDomain(savedEntity);
  }

  private isValidUUID(id: string): boolean {
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(id);
  }

  async update(id: string, user: User): Promise<User> {
    const userEntity = this.toPersistence(user, true);
    await this.typeOrmRepository.update(id, userEntity);
    const updatedEntity = await this.typeOrmRepository.findOne({ where: { id } });
    return this.toDomain(updatedEntity!);
  }

  async delete(id: string): Promise<void> {
    await this.typeOrmRepository.delete(id);
  }

  async exists(id: string): Promise<boolean> {
    const count = await this.typeOrmRepository.count({ where: { id } });
    return count > 0;
  }

  private toDomain(entity: UserEntity): User {
    return User.create(
      {
        email: new Email(entity.email),
        firstName: entity.firstName,
        lastName: entity.lastName,
        isActive: entity.isActive,
        createdAt: entity.createdAt,
        updatedAt: entity.updatedAt,
      },
      entity.id,
    );
  }

  private toPersistence(user: User, includeId: boolean = true): UserEntity {
    const entity = new UserEntity();
    // Only set ID if it's a valid UUID (from database) or if explicitly including it
    if (includeId && user.id && this.isValidUUID(user.id)) {
      entity.id = user.id;
    }
    // If ID is not a valid UUID, let TypeORM generate it (don't set entity.id)
    entity.email = user.email.toString();
    entity.firstName = user.firstName;
    entity.lastName = user.lastName;
    entity.isActive = user.isActive;
    entity.createdAt = user.createdAt;
    entity.updatedAt = user.updatedAt;
    return entity;
  }
}
