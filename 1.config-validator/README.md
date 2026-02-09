# Config Validator

Type-safe environment configuration validator.

## Run

```bash
PORT=3000 DATABASE_URL=postgres://localhost/db npm start
```

## What You'll Learn

- Enums with string values for runtime validation
- Interfaces for strict object shapes
- Type assertions (`as`) with runtime guards
- `Record<string, string | undefined>` for loose input
