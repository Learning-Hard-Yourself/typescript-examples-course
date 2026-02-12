import type { Result, ParseError, User } from './types.js';
import { ok, fail } from './constructors.js';
import { flatMap } from './operators.js';
import { assertNever } from './assertions.js';

export function parseJson(input: string): Result<unknown, ParseError> {
  try {
    return ok(JSON.parse(input));
  } catch {
    return fail({ type: "INVALID_JSON", raw: input });
  }
}

export function extractField<T>(
  obj: Record<string, unknown>,
  field: string
): Result<T, ParseError> {
  if (!(field in obj)) {
    return fail({ type: "MISSING_FIELD", field });
  }
  return ok(obj[field] as T);
}

export function validateString(
  value: unknown,
  field: string
): Result<string, ParseError> {
  if (typeof value !== "string") {
    return fail({ type: "INVALID_TYPE", field, expected: "string" });
  }
  return ok(value);
}

export function validateNumber(
  value: unknown,
  field: string
): Result<number, ParseError> {
  if (typeof value !== "number") {
    return fail({ type: "INVALID_TYPE", field, expected: "number" });
  }
  return ok(value);
}

export function parseUser(input: string): Result<User, ParseError> {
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

export function formatError(error: ParseError): string {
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
