import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginUserDto } from './dto/login-user.dto';

@Injectable()
export class AuthService {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authClient: ClientProxy,
  ) {}

  async register(createUserDto: CreateUserDto) {
    return await firstValueFrom(
      this.authClient.send({ cmd: 'register_user' }, createUserDto),
    );
  }

  async getAllUsers() {
    return await firstValueFrom(
      this.authClient.send({ cmd: 'get_all_users' }, {}),
    );
  }

  async login(loginUserDto: LoginUserDto) {
    return await firstValueFrom(
      this.authClient.send({ cmd: 'login_user' }, loginUserDto),
    );
  }
}