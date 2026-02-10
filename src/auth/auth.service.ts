import { Injectable } from '@nestjs/common';

interface User {
  id: string;
  email: string;
  password: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [];

  findByEmail({ email }: { email: string }): User | null {
    return this.users.find((user) => user.email === email) ?? null;
  }
}
