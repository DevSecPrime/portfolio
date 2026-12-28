# Backend 02. Module Structure

> **Status:** Standard · **Applies to:** Backend · **Owner:** Technical lead · **Last reviewed:** 2026-12-16
>
> **Related:** `backend/01-nestjs-architecture.md`, `backend/05-business-logic.md`

## 1. Recommended structure

```text
backend/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── config/
│   ├── common/
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── guards/
│   │   ├── interceptors/
│   │   ├── pipes/
│   │   └── utils/
│   ├── database/
│   │   ├── database.module.ts
│   │   └── migrations/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   └── billing/
│   └── integrations/
│       ├── email/
│       └── payments/
├── test/
├── .env.example
└── package.json
```

## 2. Feature module template

```text
users/
├── users.module.ts
├── users.controller.ts
├── users.service.ts
├── dto/
│   ├── create-user.dto.ts
│   ├── update-user.dto.ts
│   └── user-query.dto.ts
├── responses/
│   └── user.response.ts
├── repositories/
│   └── users.repository.ts
├── policies/
│   └── users.policy.ts
└── users.service.spec.ts
```

Create `repositories/`, `policies/` or other subfolders only when the feature needs them.

## 3. Module rules

- Each module MUST own one coherent business capability.
- Each module MUST declare its providers and controllers explicitly.
- Export only providers required by other modules.
- Do not export every provider by default.
- Do not import another module's internal files directly.
- Shared modules MUST be small and stable.
- Avoid circular module dependencies.
- Avoid putting domain-specific services in `common/`.
- Keep external provider code under `integrations/` or within the owning module behind an adapter.

## 4. Example module

```ts
@Module({
  imports: [DatabaseModule],
  controllers: [UsersController],
  providers: [UsersService, UsersRepository],
  exports: [UsersService],
})
export class UsersModule {}
```

The module exports only the service intended as its public interface. The exact provider setup depends on the selected ORM and repository pattern.

## 5. Controller example

```ts
@Controller({ path: "users", version: "1" })
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.usersService.findById(id);
  }
}
```

Apply the project's authentication, authorization, parameter validation and response DTO rules. The example omits those details for brevity.

## 6. Service example

```ts
@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findById(id: string) {
    const user = await this.usersRepository.findById(id);
    if (!user) throw new NotFoundException("User not found");
    return user;
  }
}
```

Use application-specific errors and response mapping in production. Do not expose persistence entities directly.

## 7. Cross-module communication

Preferred order:
1. Call another module's exported application service for a synchronous use case.
2. Use a domain/application event for decoupled follow-up work.
3. Use a queue for asynchronous or retryable work.

Do not access another module's repository or private provider directly.

## 8. Module creation checklist

- [ ] Business responsibility is clear.
- [ ] Public interface is defined.
- [ ] DTOs validate all external input.
- [ ] Controller contains transport logic only.
- [ ] Service owns use-case orchestration.
- [ ] Persistence is isolated.
- [ ] Authorization is applied.
- [ ] Errors and response contracts are defined.
- [ ] Tests cover success, failure and permission cases.
- [ ] Swagger documentation is updated.
