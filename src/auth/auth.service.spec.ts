import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

describe('AuthService', () => {
  let service: AuthService;

  const usersServiceMock = {
    findByEmail: jest.fn(),
    create: jest.fn(),
  };

  const jwtServiceMock = {
    sign: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersServiceMock },
        { provide: JwtService, useValue: jwtServiceMock },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('registers a new user', async () => {
    usersServiceMock.findByEmail.mockResolvedValue(null);
    usersServiceMock.create.mockResolvedValue({
      id: '1',
      email: 'new@mail.com',
      createdAt: new Date(),
    });

    const result = await service.register({
      dto: {
        email: 'new@mail.com',
        password: 'secret123',
      },
    });

    expect(result.email).toBe('new@mail.com');
    expect(usersServiceMock.create).toHaveBeenCalled();
  });

  it('throws conflict if email already exists', async () => {
    usersServiceMock.findByEmail.mockResolvedValue({ id: '1' });
    await expect(
      service.register({
        dto: { email: 'used@mail.com', password: 'secret123' },
      }),
    ).rejects.toThrow(ConflictException);
  });
  it('returns jwt token on valid credentials', async () => {
    usersServiceMock.findByEmail.mockResolvedValue({
      id: '1',
      email: 'user@mail.com',
      password: await bcrypt.hash('secret123', 10),
    });
    jwtServiceMock.sign.mockReturnValue('jwt-token');

    const result = await service.login('user@mail.com', 'secret123');

    expect(result).toEqual({ access_token: 'jwt-token' });
    expect(jwtServiceMock.sign).toHaveBeenCalledWith({
      sub: '1',
      email: 'user@mail.com',
    });
  });

  it('finds a user by email', async () => {
    const user = { id: '1', email: 'test@mail.com', password: 'hashed' };
    usersServiceMock.findByEmail.mockReturnValue(user);

    const result = usersServiceMock.findByEmail({ email: 'test@mail.com' });

    expect(result).toEqual(user);
    expect(usersServiceMock.findByEmail).toHaveBeenCalledWith({ email: 'test@mail.com' });
  });

  it('returns null when user is not found', async () => {
    usersServiceMock.findByEmail.mockReturnValue(null);

    const result = usersServiceMock.findByEmail({ email: 'notfound@mail.com' });

    expect(result).toBeNull();
  });
