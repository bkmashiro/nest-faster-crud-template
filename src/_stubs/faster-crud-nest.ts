/**
 * Stub implementations for @faster-crud/nest
 * Replace with actual package when published: npm install @faster-crud/nest
 */

import { DynamicModule, Module, Type } from '@nestjs/common';
import { PageQuery, PageResult } from './faster-crud-core';

export interface ResourceFeatureConfig<T> {
  resource: Type<T>;
  service: Type<any>;
}

export function ResourceService<T>(resource: Type<T>): Type<any> {
  class BaseResourceService {
    protected validateCreate(dto: Partial<T>): void {
      const rules = Reflect.getMetadata('faster-crud:rules', resource.prototype) ?? {};
      for (const [field, fieldRules] of Object.entries(rules) as [string, any[]][]) {
        for (const rule of fieldRules) {
          const value = (dto as any)[field];
          if (rule.type === 'required' && (value === undefined || value === null || value === '')) {
            throw new Error(`Field '${field}' is required`);
          }
          if (rule.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            throw new Error(`Field '${field}' must be a valid email`);
          }
          if (rule.type === 'length' && value) {
            const len = String(value).length;
            if (len < rule.min || len > rule.max) {
              throw new Error(`Field '${field}' length must be between ${rule.min} and ${rule.max}`);
            }
          }
        }
      }
    }

    protected filterForView(entity: T, view: string): T {
      const hidden = Reflect.getMetadata('faster-crud:hidden', resource.prototype) ?? {};
      const result = { ...entity } as any;
      for (const [field, views] of Object.entries(hidden) as [string, string[]][]) {
        if (views.includes(view)) {
          delete result[field];
        }
      }
      return result as T;
    }
  }

  return BaseResourceService as Type<any>;
}

@Module({})
export class NestCrudModule {
  static forFeature<T>(configs: ResourceFeatureConfig<T>[]): DynamicModule {
    const providers = configs.map(cfg => cfg.service);
    return {
      module: NestCrudModule,
      providers,
      exports: providers,
    };
  }
}
