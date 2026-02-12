export type Success<T> = {
  readonly ok: true;
  readonly value: T;
};

export type Failure<E> = {
  readonly ok: false;
  readonly error: E;
};

export type Result<T, E> = Success<T> | Failure<E>;

export type ParseError =
  | { type: "INVALID_JSON"; raw: string }
  | { type: "MISSING_FIELD"; field: string }
  | { type: "INVALID_TYPE"; field: string; expected: string };

export interface User {
  id: number;
  name: string;
  email: string;
}
