export type Brand<T, B extends string> = T & { readonly __brand: B };

export type UserId = Brand<number, "UserId">;
export type PostId = Brand<number, "PostId">;

export type ColumnType = "string" | "number" | "boolean" | "date";

export type ColumnDef = {
  type: ColumnType;
  nullable?: boolean;
  primaryKey?: boolean;
};

export type InferColumnType<T extends ColumnDef> =
  T["type"] extends "string" ? string :
  T["type"] extends "number" ? number :
  T["type"] extends "boolean" ? boolean :
  T["type"] extends "date" ? Date :
  never;

export type InferNullable<T extends ColumnDef, V> =
  T["nullable"] extends true ? V | null : V;

export type InferColumn<T extends ColumnDef> =
  InferNullable<T, InferColumnType<T>>;

export type Schema = Record<string, ColumnDef>;

export type InferSchema<S extends Schema> = {
  [K in keyof S]: InferColumn<S[K]>;
};

export type WhereCondition<T> =
  | { op: "eq"; value: T }
  | { op: "neq"; value: T }
  | { op: "gt"; value: T }
  | { op: "lt"; value: T }
  | { op: "gte"; value: T }
  | { op: "lte"; value: T }
  | { op: "in"; value: T[] }
  | { op: "like"; value: string };

export type SortDirection = "asc" | "desc";

export type QueryState<T, Selected extends keyof T = keyof T> = {
  table: string;
  selected: Selected[];
  conditions: Array<{
    column: keyof T;
    condition: WhereCondition<T[keyof T]>;
  }>;
  orderBy: Array<{
    column: keyof T;
    direction: SortDirection;
  }>;
  limit?: number;
};
