import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Create users
  @Post('db1')
  createDb1(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createDb1(createUserDto);
  }

  @Post('db2')
  createDb2(@Body() createUserDto: CreateUserDto) {
    return this.usersService.createDb2(createUserDto);
  }

  // Get all users
  @Get('db1')
  findAllDb1() {
    return this.usersService.findAllDb1();
  }

  @Get('db2')
  findAllDb2() {
    return this.usersService.findAllDb2();
  }

  // Get user by id
  @Get('db1/:id')
  findOneDb1(@Param('id') id: string) {
    return this.usersService.findOneDb1(+id);
  }

  @Get('db2/:id')
  findOneDb2(@Param('id') id: string) {
    return this.usersService.findOneDb2(+id);
  }

  // Update user
  @Patch('db1/:id')
  updateDb1(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.updateDb1(+id, updateUserDto);
  }

  @Patch('db2/:id')
  updateDb2(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.updateDb2(+id, updateUserDto);
  }

  // Delete user
  @Delete('db1/:id')
  removeDb1(@Param('id') id: string) {
    return this.usersService.removeDb1(+id);
  }

  @Delete('db2/:id')
  removeDb2(@Param('id') id: string) {
    return this.usersService.removeDb2(+id);
  }
}
