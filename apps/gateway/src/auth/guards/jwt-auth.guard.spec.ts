import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtAuthGuard } from './jwt-auth.guard';

describe('JwtAuthGuard', () => {
  let guard: JwtAuthGuard;
  let jwtService: jest.Mocked<JwtService>;
  let mockExecutionContext: jest.Mocked<ExecutionContext>;

  const mockRequest = {
    headers: {},
  };

  const mockPayload = {
    userId: '123e4567-e89b-12d3-a456-426614174000',
    email: 'test@example.com',
  };

  beforeEach(() => {
    const mockJwtService = {
      verify: jest.fn(),
    };

    mockExecutionContext = {
      switchToHttp: jest.fn().mockReturnValue({
        getRequest: jest.fn().mockReturnValue(mockRequest),
      }),
    } as any;

    jwtService = mockJwtService as any;
    guard = new JwtAuthGuard(jwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
    mockRequest.headers = {};
  });

  it('should allow access with valid Bearer token', () => {
    const validToken = 'valid-jwt-token';
    mockRequest.headers = {
      authorization: `Bearer ${validToken}`,
    };

    jwtService.verify.mockReturnValue(mockPayload);

    const result = guard.canActivate(mockExecutionContext);

    expect(result).toBe(true);
    expect(jwtService.verify).toHaveBeenCalledWith(validToken);
    expect(mockRequest['user']).toEqual(mockPayload);
  });

  it('should throw UnauthorizedException when authorization header is missing', () => {
    mockRequest.headers = {};

    expect(() => guard.canActivate(mockExecutionContext)).toThrow(
      UnauthorizedException,
    );
    expect(() => guard.canActivate(mockExecutionContext)).toThrow(
      'Authorization header missing',
    );
    expect(jwtService.verify).not.toHaveBeenCalled();
  });

  it('should throw UnauthorizedException when token format is invalid', () => {
    mockRequest.headers = {
      authorization: 'InvalidFormat token',
    };

    expect(() => guard.canActivate(mockExecutionContext)).toThrow(
      UnauthorizedException,
    );
    expect(() => guard.canActivate(mockExecutionContext)).toThrow(
      'Invalid authorization token',
    );
    expect(jwtService.verify).not.toHaveBeenCalled();
  });

  it('should throw UnauthorizedException when token is missing after Bearer', () => {
    mockRequest.headers = {
      authorization: 'Bearer ',
    };

    expect(() => guard.canActivate(mockExecutionContext)).toThrow(
      UnauthorizedException,
    );
    expect(() => guard.canActivate(mockExecutionContext)).toThrow(
      'Invalid authorization token',
    );
    expect(jwtService.verify).not.toHaveBeenCalled();
  });

  it('should throw UnauthorizedException when token is invalid or expired', () => {
    const invalidToken = 'invalid-jwt-token';
    mockRequest.headers = {
      authorization: `Bearer ${invalidToken}`,
    };

    jwtService.verify.mockImplementation(() => {
      throw new Error('Token expired');
    });

    expect(() => guard.canActivate(mockExecutionContext)).toThrow(
      UnauthorizedException,
    );
    expect(() => guard.canActivate(mockExecutionContext)).toThrow(
      'Invalid or expired token',
    );
    expect(jwtService.verify).toHaveBeenCalledWith(invalidToken);
  });
});

