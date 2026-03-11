/**
 * Stub implementations for @faster-crud/core
 * Replace with actual package when published: npm install @faster-crud/core
 */

export interface ResourceOptions {
  operations?: string[];
  pagination?: { max?: number };
}

export interface ColOptions {
  label?: string;
  list?: { sortable?: boolean; filterable?: boolean };
  ui?: { widget?: string };
}

export interface PageQuery<T> {
  page?: { current?: number; size?: number };
  filter?: Partial<T>;
  sort?: { field?: keyof T; order?: 'asc' | 'desc' };
}

export interface PageResult<T> {
  data: T[];
  total: number;
  page: number;
  size: number;
}

// Decorators
export function Resource(name: string, options?: ResourceOptions): ClassDecorator {
  return (target) => {
    Reflect.defineMetadata('faster-crud:resource', { name, options }, target);
  };
}

export function Col(options?: ColOptions): PropertyDecorator {
  return (target, key) => {
    const cols = Reflect.getMetadata('faster-crud:cols', target) ?? {};
    cols[key as string] = options ?? {};
    Reflect.defineMetadata('faster-crud:cols', cols, target);
  };
}

export function Deny(...operations: string[]): PropertyDecorator {
  return (target, key) => {
    const deny = Reflect.getMetadata('faster-crud:deny', target) ?? {};
    deny[key as string] = operations;
    Reflect.defineMetadata('faster-crud:deny', deny, target);
  };
}

export function Readonly(): PropertyDecorator {
  return Deny('create', 'update');
}

export function Hidden(...views: string[]): PropertyDecorator {
  return (target, key) => {
    const hidden = Reflect.getMetadata('faster-crud:hidden', target) ?? {};
    hidden[key as string] = views;
    Reflect.defineMetadata('faster-crud:hidden', hidden, target);
  };
}

export function Searchable(): PropertyDecorator {
  return (target, key) => {
    const searchable = Reflect.getMetadata('faster-crud:searchable', target) ?? [];
    searchable.push(key as string);
    Reflect.defineMetadata('faster-crud:searchable', searchable, target);
  };
}

export function Ignore(): PropertyDecorator {
  return (target, key) => {
    const ignore = Reflect.getMetadata('faster-crud:ignore', target) ?? [];
    ignore.push(key as string);
    Reflect.defineMetadata('faster-crud:ignore', ignore, target);
  };
}

export const Rule = {
  required(): PropertyDecorator {
    return (target, key) => {
      const rules = Reflect.getMetadata('faster-crud:rules', target) ?? {};
      rules[key as string] = [...(rules[key as string] ?? []), { type: 'required' }];
      Reflect.defineMetadata('faster-crud:rules', rules, target);
    };
  },
  length(min: number, max: number): PropertyDecorator {
    return (target, key) => {
      const rules = Reflect.getMetadata('faster-crud:rules', target) ?? {};
      rules[key as string] = [...(rules[key as string] ?? []), { type: 'length', min, max }];
      Reflect.defineMetadata('faster-crud:rules', rules, target);
    };
  },
  email(): PropertyDecorator {
    return (target, key) => {
      const rules = Reflect.getMetadata('faster-crud:rules', target) ?? {};
      rules[key as string] = [...(rules[key as string] ?? []), { type: 'email' }];
      Reflect.defineMetadata('faster-crud:rules', rules, target);
    };
  },
};
