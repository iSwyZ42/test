import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { createApiResponse } from '@monorepo/shared';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async validateUser(email: string, password: string): Promise<any> {
    // In a real implementation, you would query the database
    const user = await this.findUserByEmail(email);
    
    if (user && await bcrypt.compare(password, user.password)) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async login(email: string, password: string) {
    const user = await this.validateUser(email, password);
    
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { email: user.email, sub: user.id };
    
    return createApiResponse(
      true,
      {
        access_token: this.jwtService.sign(payload),
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
      },
      'Login successful'
    );
  }

  async register(userData: { email: string; password: string; name: string }) {
    // In a real implementation, you would save to database
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    
    const newUser = {
      id: '1',
      email: userData.email,
      name: userData.name,
      password: hashedPassword,
      createdAt: new Date().toISOString(),
    };

    const payload = { email: newUser.email, sub: newUser.id };
    
    return createApiResponse(
      true,
      {
        access_token: this.jwtService.sign(payload),
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
        },
      },
      'Registration successful'
    );
  }

  private async findUserByEmail(email: string): Promise<any> {
    // Mock user for demo purposes
    return {
      id: '1',
      email: 'user@example.com',
      name: 'Demo User',
      password: '$2b$10$example.hash.for.password123', // hashed 'password123'
    };
  }
}
