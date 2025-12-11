import {
  Injectable,
  ConflictException,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { UserRepository } from './user.repository';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { LoginUserDto } from './dto/login-user.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { User } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
  ) {}

  private toUserResponse(user: User): UserResponseDto {
    const { password: _password, ...userWithoutPassword } = user;
    return new UserResponseDto(userWithoutPassword);
  }

  async registerUser(createUserDto: CreateUserDto): Promise<UserResponseDto> {
    try {
      const existingUser = await this.userRepository.findByEmail(
        createUserDto.email,
      );

      if (existingUser) {
        throw new ConflictException('User with this email already exists');
      }

      const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

      const user = await this.userRepository.create({
        ...createUserDto,
        password: hashedPassword,
      });

      return this.toUserResponse(user);
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to register user');
    }
  }

  async getAllUsers(): Promise<UserResponseDto[]> {
    try {
      const users = await this.userRepository.findAll();
      return users.map((user) => this.toUserResponse(user as User));
    } catch (error) {
      throw new InternalServerErrorException('Failed to fetch users');
    }
  }

  async loginUser(loginUserDto: LoginUserDto): Promise<LoginResponseDto> {
    try {
      const user = await this.userRepository.findByEmail(loginUserDto.email);

      if (!user) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const isPasswordValid = await bcrypt.compare(
        loginUserDto.password,
        user.password,
      );

      if (!isPasswordValid) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const payload = { userId: user.id, email: user.email };
      const accessToken = await this.jwtService.signAsync(payload);

      return new LoginResponseDto({
        accessToken,
        user: this.toUserResponse(user),
      });
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new InternalServerErrorException('Failed to login user');
    }
  }
}