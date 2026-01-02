import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User, 'db1')
    private db1UserRepo: Repository<User>,

    @InjectRepository(User, 'db2')
    private db2UserRepo: Repository<User>,
  ) {}

  async createDb1(createUserDto: CreateUserDto) {
    const user = this.db1UserRepo.create(createUserDto);
    return this.db1UserRepo.save(user);
  }

  async createDb2(createUserDto: CreateUserDto) {
    const user = this.db2UserRepo.create(createUserDto);
    return this.db2UserRepo.save(user);
  }

  async findAllDb1() {
    return this.db1UserRepo.find();
  }

  async findAllDb2() {
    return this.db2UserRepo.find();
  }

  async findOneDb1(id: number) {
    return this.db1UserRepo.findOneBy({ id });
  }

  async findOneDb2(id: number) {
    return this.db2UserRepo.findOneBy({ id });
  }

  async updateDb1(id: number, updateUserDto: UpdateUserDto) {
    await this.db1UserRepo.update(id, updateUserDto);
    return this.findOneDb1(id);
  }

  async updateDb2(id: number, updateUserDto: UpdateUserDto) {
    await this.db2UserRepo.update(id, updateUserDto);
    return this.findOneDb2(id);
  }

  async removeDb1(id: number) {
    return this.db1UserRepo.delete(id);
  }

  async removeDb2(id: number) {
    return this.db2UserRepo.delete(id);
  }
}
