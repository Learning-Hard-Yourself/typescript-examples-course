import type { Schema, InferSchema, WhereCondition, SortDirection, QueryState } from './types.js';

export class QueryBuilder<T, Selected extends keyof T = keyof T> {
  private state: QueryState<T, Selected>;

  constructor(table: string) {
    this.state = {
      table,
      selected: [] as unknown as Selected[],
      conditions: [],
      orderBy: [],
    };
  }

  select<K extends keyof T>(
    ...columns: K[]
  ): QueryBuilder<T, K> {
    const newBuilder = new QueryBuilder<T, K>(this.state.table);
    newBuilder.state = {
      ...this.state,
      selected: columns,
    } as QueryState<T, K>;
    return newBuilder;
  }

  where<K extends keyof T>(
    column: K,
    condition: WhereCondition<T[K]>
  ): QueryBuilder<T, Selected> {
    this.state.conditions.push({
      column,
      condition: condition as WhereCondition<T[keyof T]>,
    });
    return this;
  }

  orderBy<K extends keyof T>(
    column: K,
    direction: SortDirection = "asc"
  ): QueryBuilder<T, Selected> {
    this.state.orderBy.push({ column, direction });
    return this;
  }

  limit(count: number): QueryBuilder<T, Selected> {
    this.state.limit = count;
    return this;
  }

  toSQL(): string {
    const cols = this.state.selected.length > 0
      ? this.state.selected.join(", ")
      : "*";

    let sql = `SELECT ${cols} FROM ${this.state.table}`;

    if (this.state.conditions.length > 0) {
      const whereClauses = this.state.conditions.map(({ column, condition }) => {
        const col = String(column);
        switch (condition.op) {
          case "eq": return `${col} = ${JSON.stringify(condition.value)}`;
          case "neq": return `${col} != ${JSON.stringify(condition.value)}`;
          case "gt": return `${col} > ${condition.value}`;
          case "lt": return `${col} < ${condition.value}`;
          case "gte": return `${col} >= ${condition.value}`;
          case "lte": return `${col} <= ${condition.value}`;
          case "in": return `${col} IN (${condition.value.map(v => JSON.stringify(v)).join(", ")})`;
          case "like": return `${col} LIKE ${JSON.stringify(condition.value)}`;
        }
      });
      sql += ` WHERE ${whereClauses.join(" AND ")}`;
    }

    if (this.state.orderBy.length > 0) {
      const orderClauses = this.state.orderBy
        .map(({ column, direction }) => `${String(column)} ${direction.toUpperCase()}`)
        .join(", ");
      sql += ` ORDER BY ${orderClauses}`;
    }

    if (this.state.limit !== undefined) {
      sql += ` LIMIT ${this.state.limit}`;
    }

    return sql;
  }

  execute(): Pick<T, Selected>[] {
    console.log("Executing:", this.toSQL());
    return [];
  }
}

export function createTable<S extends Schema>(
  name: string,
  _schema: S
): QueryBuilder<InferSchema<S>> {
  return new QueryBuilder<InferSchema<S>>(name);
}
