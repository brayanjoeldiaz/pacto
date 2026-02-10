import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service';

describe('UsersService', () => {
  let service: UsersService;

  const prismaMock = {
    user: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('hashes password when creating users', async () => {
    prismaMock.user.create.mockResolvedValue({
      id: '1',
      email: 'mail@test.com',
      password: 'hashed-pass',
      createdAt: new Date(),
    });

    await service.create({ email: 'mail@test.com', password: 'secret123' });

    expect(prismaMock.user.create).toHaveBeenCalledTimes(1);
    const [{ data }] = prismaMock.user.create.mock.calls[0];
    expect(data.email).toBe('mail@test.com');
    expect(data.password).not.toBe('secret123');
    expect(data.password).toMatch(/^\$2[aby]\$/);
  });

  it('does not return password in findAll', async () => {
    prismaMock.user.findMany.mockResolvedValue([
      {
        id: '1',
        email: 'mail@test.com',
        password: 'hashed-pass',
        createdAt: new Date(),
      },
    ]);

    const result = await service.findAll();

    expect(result[0]).not.toHaveProperty('password');
  });
});
