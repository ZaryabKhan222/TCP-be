import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) {}

  @MessagePattern({ cmd: 'register_user' })
  async registerUser(@Payload() createUserDto: CreateUserDto) {
    return await this.userService.registerUser(createUserDto);
  }

  @MessagePattern({ cmd: 'get_all_users' })
  async getAllUsers() {
    return await this.userService.getAllUsers();
  }

  @MessagePattern({ cmd: 'login_user' })
  async loginUser(@Payload() loginUserDto: LoginUserDto) {
    return await this.userService.loginUser(loginUserDto);
  }
}