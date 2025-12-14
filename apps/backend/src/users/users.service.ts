import { Injectable } from '@nestjs/common';
import { createApiResponse, createPaginatedResponse, User } from '@monorepo/shared';

@Injectable()
export class UsersService {
  // Mock data for demonstration
  private users: User[] = [
    {
      id: '1',
      email: 'user@example.com',
      name: 'Demo User',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  async findAll(page: number = 1, limit: number = 10): Promise<any> {
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedUsers = this.users.slice(startIndex, endIndex);

    return createPaginatedResponse(paginatedUsers, page, limit, this.users.length);
  }

  async findOne(id: string): Promise<any> {
    const user = this.users.find(u => u.id === id);
    
    if (!user) {
      return createApiResponse(false, null, 'User not found');
    }

    return createApiResponse(true, user);
  }

  async update(id: string, updateData: Partial<User>): Promise<any> {
    const userIndex = this.users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      return createApiResponse(false, null, 'User not found');
    }

    this.users[userIndex] = {
      ...this.users[userIndex],
      ...updateData,
      updatedAt: new Date().toISOString(),
    };

    return createApiResponse(true, this.users[userIndex], 'User updated successfully');
  }

  async remove(id: string): Promise<any> {
    const userIndex = this.users.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
      return createApiResponse(false, null, 'User not found');
    }

    this.users.splice(userIndex, 1);
    return createApiResponse(true, null, 'User deleted successfully');
  }
}
