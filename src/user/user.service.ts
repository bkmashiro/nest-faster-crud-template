import { Injectable } from '@nestjs/common';
import { ResourceService } from '@faster-crud/nest';
import { PageQuery, PageResult } from '@faster-crud/core';
import { User } from './user.entity';

@Injectable()
export class UserService extends ResourceService(User) {
  private store: (User & { id: number })[] = [];
  private seq = 1;

  async create(dto: Partial<User>): Promise<User> {
    this.validateCreate(dto);
    const u = { ...dto, id: this.seq++, createdAt: new Date(), role: 'user' } as User & { id: number };
    this.store.push(u);
    return u;
  }

  async list(query: PageQuery<User>): Promise<PageResult<User>> {
    const { page } = query ?? {};
    const items = this.store.map(u => this.filterForView(u, 'list'));
    const current = page?.current ?? 1;
    const size    = page?.size    ?? 10;
    return {
      data:  items.slice((current - 1) * size, current * size),
      total: items.length,
      page:  current,
      size,
    };
  }

  async get(id: number): Promise<User | null> {
    const u = this.store.find(x => x.id === id);
    return u ? this.filterForView(u, 'get') : null;
  }

  async update(id: number, dto: Partial<User>): Promise<User> {
    const idx = this.store.findIndex(x => x.id === id);
    if (idx === -1) throw new Error('User not found');
    this.store[idx] = { ...this.store[idx], ...dto };
    return this.store[idx];
  }

  async remove(id: number): Promise<void> {
    this.store = this.store.filter(x => x.id !== id);
  }
}
