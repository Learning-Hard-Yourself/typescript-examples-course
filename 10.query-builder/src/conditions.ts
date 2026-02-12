import type { WhereCondition } from './types.js';

export function eq<T>(value: T): WhereCondition<T> {
  return { op: "eq", value };
}

export function gt<T>(value: T): WhereCondition<T> {
  return { op: "gt", value };
}

export function lt<T>(value: T): WhereCondition<T> {
  return { op: "lt", value };
}

export function inList<T>(values: T[]): WhereCondition<T> {
  return { op: "in", value: values };
}

export function like(pattern: string): WhereCondition<string> {
  return { op: "like", value: pattern };
}
