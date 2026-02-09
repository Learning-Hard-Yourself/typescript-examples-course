type Success<T> = {
  readonly ok: true;
  readonly value: T;
};

type Failure<E> = {
  readonly ok: false;
  readonly error: E;
};

type Result<T, E> = Success<T> | Failure<E>;

function ok<T>(value: T): Success<T> {
  return { ok: true, value };
}

function fail<E>(error: E): Failure<E> {
  return { ok: false, error };
}

function assertOk<T, E>(result: Result<T, E>): asserts result is Success<T> {
  if (!result.ok) {
    throw new Error(
      typeof result.error === "string"
        ? result.error
        : "Result was not ok"
    );
  }
}

function assertFail<T, E>(result: Result<T, E>): asserts result is Failure<E> {
  if (result.ok) {
    throw new Error("Expected failure but got success");
  }
}

function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}

function map<T, E, U>(
  result: Result<T, E>,
  fn: (value: T) => U
): Result<U, E> {
  if (result.ok) {
    return ok(fn(result.value));
  }
  return result;
}

function flatMap<T, E, U>(
  result: Result<T, E>,
  fn: (value: T) => Result<U, E>
): Result<U, E> {
  if (result.ok) {
    return fn(result.value);
  }
  return result;
}

function mapError<T, E, F>(
  result: Result<T, E>,
  fn: (error: E) => F
): Result<T, F> {
  if (!result.ok) {
    return fail(fn(result.error));
  }
  return result;
}

function match<T, E, U>(
  result: Result<T, E>,
  handlers: {
    ok: (value: T) => U;
    fail: (error: E) => U;
  }
): U {
  if (result.ok) {
    return handlers.ok(result.value);
  }
  return handlers.fail(result.error);
}

type ParseError =
  | { type: "INVALID_JSON"; raw: string }
  | { type: "MISSING_FIELD"; field: string }
  | { type: "INVALID_TYPE"; field: string; expected: string };

interface User {
  id: number;
  name: string;
  email: string;
}

function parseJson(input: string): Result<unknown, ParseError> {
  try {
    return ok(JSON.parse(input));
  } catch {
    return fail({ type: "INVALID_JSON", raw: input });
  }
}

function extractField<T>(
  obj: Record<string, unknown>,
  field: string
): Result<T, ParseError> {
  if (!(field in obj)) {
    return fail({ type: "MISSING_FIELD", field });
  }
  return ok(obj[field] as T);
}

function validateString(
  value: unknown,
  field: string
): Result<string, ParseError> {
  if (typeof value !== "string") {
    return fail({ type: "INVALID_TYPE", field, expected: "string" });
  }
  return ok(value);
}

function validateNumber(
  value: unknown,
  field: string
): Result<number, ParseError> {
  if (typeof value !== "number") {
    return fail({ type: "INVALID_TYPE", field, expected: "number" });
  }
  return ok(value);
}

function parseUser(input: string): Result<User, ParseError> {
  const jsonResult = parseJson(input);
  if (!jsonResult.ok) return jsonResult;

  const obj = jsonResult.value as Record<string, unknown>;

  const idResult = flatMap(
    extractField<unknown>(obj, "id"),
    (v) => validateNumber(v, "id")
  );
  if (!idResult.ok) return idResult;

  const nameResult = flatMap(
    extractField<unknown>(obj, "name"),
    (v) => validateString(v, "name")
  );
  if (!nameResult.ok) return nameResult;

  const emailResult = flatMap(
    extractField<unknown>(obj, "email"),
    (v) => validateString(v, "email")
  );
  if (!emailResult.ok) return emailResult;

  return ok({
    id: idResult.value,
    name: nameResult.value,
    email: emailResult.value,
  });
}

function formatError(error: ParseError): string {
  switch (error.type) {
    case "INVALID_JSON":
      return `Invalid JSON: "${error.raw.slice(0, 20)}..."`;
    case "MISSING_FIELD":
      return `Missing required field: ${error.field}`;
    case "INVALID_TYPE":
      return `Field "${error.field}" should be ${error.expected}`;
    default:
      return assertNever(error);
  }
}

const validJson = '{"id": 1, "name": "Alice", "email": "alice@example.com"}';
const invalidJson = '{"id": "not-a-number", "name": "Bob"}';
const malformedJson = 'not json at all';

console.log("=== Result Pattern Demo ===\n");

const result1 = parseUser(validJson);
console.log("Valid input:");
console.log(match(result1, {
  ok: (user) => `✅ Parsed user: ${user.name} (${user.email})`,
  fail: (err) => `❌ Error: ${formatError(err)}`,
}));

const result2 = parseUser(invalidJson);
console.log("\nInvalid type:");
console.log(match(result2, {
  ok: (user) => `✅ Parsed user: ${user.name}`,
  fail: (err) => `❌ Error: ${formatError(err)}`,
}));

const result3 = parseUser(malformedJson);
console.log("\nMalformed JSON:");
console.log(match(result3, {
  ok: (user) => `✅ Parsed user: ${user.name}`,
  fail: (err) => `❌ Error: ${formatError(err)}`,
}));

console.log("\n=== Using assertOk ===\n");

const goodResult = parseUser(validJson);
assertOk(goodResult);
console.log(`After assertOk, we can safely access: ${goodResult.value.name}`);
