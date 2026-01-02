import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User], 'db1'), // database 1
    TypeOrmModule.forFeature([User], 'db2'), // database 2
  ],
  providers: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
