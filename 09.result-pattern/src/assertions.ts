import type { Result, Success, Failure } from './types.js';

export function assertOk<T, E>(result: Result<T, E>): asserts result is Success<T> {
  if (!result.ok) {
    throw new Error(
      typeof result.error === "string"
        ? result.error
        : "Result was not ok"
    );
  }
}

export function assertFail<T, E>(result: Result<T, E>): asserts result is Failure<E> {
  if (result.ok) {
    throw new Error("Expected failure but got success");
  }
}

export function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}
