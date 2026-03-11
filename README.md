# nest-faster-crud-template

A NestJS starter template showcasing **@faster-crud** — end-to-end type-safe CRUD with decorator-driven API generation.

[![npm: @faster-crud/core](https://img.shields.io/npm/v/@faster-crud/core?label=%40faster-crud%2Fcore&style=flat-square)](https://www.npmjs.com/package/@faster-crud/core)
[![npm: @faster-crud/nest](https://img.shields.io/npm/v/@faster-crud/nest?label=%40faster-crud%2Fnest&style=flat-square)](https://www.npmjs.com/package/@faster-crud/nest)
[![MIT License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

## Quick Start

```bash
git clone https://github.com/bkmashiro/nest-faster-crud-template
cd nest-faster-crud-template
pnpm install
pnpm start
```

API runs on `http://localhost:3000`.

## What's included

- `User` entity with full `@faster-crud` decorators
- In-memory store (swap for TypeORM/Prisma in your project)
- Auto-generated routes: `POST/GET/GET:id/PATCH:id/DELETE:id /users`

## Decorator cheat sheet

| Decorator | Description |
|-----------|-------------|
| `@Resource(name, opts)` | Mark a class as a CRUD resource |
| `@Col(opts)` | Declare a CRUD field with label + UI hints |
| `@Deny(...ops)` | Deny field access on specific operations |
| `@Readonly()` | Shorthand for `@Deny('create', 'update')` |
| `@Hidden(...views)` | Omit field from list/get responses |
| `@Searchable()` | Allow field in query filters |
| `@Ignore()` | Completely exclude field from CRUD |
| `@Rule.required()` | Runtime required validation |
| `@Rule.length(min, max)` | String length validation |
| `@Rule.email()` | Email format validation |

## Learn more

- [npm: @faster-crud/core](https://www.npmjs.com/package/@faster-crud/core)
- [npm: @faster-crud/nest](https://www.npmjs.com/package/@faster-crud/nest)
- [GitHub: bkmashiro/nest-faster-crud](https://github.com/bkmashiro/nest-faster-crud)
