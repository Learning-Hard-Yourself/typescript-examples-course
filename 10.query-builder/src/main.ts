type Brand<T, B extends string> = T & { readonly __brand: B };

type UserId = Brand<number, "UserId">;
type PostId = Brand<number, "PostId">;

type ColumnType = "string" | "number" | "boolean" | "date";

type ColumnDef = {
  type: ColumnType;
  nullable?: boolean;
  primaryKey?: boolean;
};

type InferColumnType<T extends ColumnDef> =
  T["type"] extends "string" ? string :
  T["type"] extends "number" ? number :
  T["type"] extends "boolean" ? boolean :
  T["type"] extends "date" ? Date :
  never;

type InferNullable<T extends ColumnDef, V> =
  T["nullable"] extends true ? V | null : V;

type InferColumn<T extends ColumnDef> =
  InferNullable<T, InferColumnType<T>>;

type Schema = Record<string, ColumnDef>;

type InferSchema<S extends Schema> = {
  [K in keyof S]: InferColumn<S[K]>;
};

type WhereCondition<T> =
  | { op: "eq"; value: T }
  | { op: "neq"; value: T }
  | { op: "gt"; value: T }
  | { op: "lt"; value: T }
  | { op: "gte"; value: T }
  | { op: "lte"; value: T }
  | { op: "in"; value: T[] }
  | { op: "like"; value: string };

type SortDirection = "asc" | "desc";

type QueryState<T, Selected extends keyof T = keyof T> = {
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

function eq<T>(value: T): WhereCondition<T> {
  return { op: "eq", value };
}

function gt<T>(value: T): WhereCondition<T> {
  return { op: "gt", value };
}

function lt<T>(value: T): WhereCondition<T> {
  return { op: "lt", value };
}

function inList<T>(values: T[]): WhereCondition<T> {
  return { op: "in", value: values };
}

function like(pattern: string): WhereCondition<string> {
  return { op: "like", value: pattern };
}

class QueryBuilder<T, Selected extends keyof T = keyof T> {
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

const userSchema = {
  id: { type: "number" as const, primaryKey: true },
  name: { type: "string" as const },
  email: { type: "string" as const },
  age: { type: "number" as const, nullable: true },
  createdAt: { type: "date" as const },
} satisfies Schema;

type User = InferSchema<typeof userSchema>;

const postSchema = {
  id: { type: "number" as const, primaryKey: true },
  title: { type: "string" as const },
  content: { type: "string" as const },
  authorId: { type: "number" as const },
  published: { type: "boolean" as const },
} satisfies Schema;

type Post = InferSchema<typeof postSchema>;

function createTable<S extends Schema>(
  name: string,
  _schema: S
): QueryBuilder<InferSchema<S>> {
  return new QueryBuilder<InferSchema<S>>(name);
}

const users = createTable("users", userSchema);
const posts = createTable("posts", postSchema);

console.log("=== Type-Safe Query Builder Demo ===\n");

const query1 = users
  .select("id", "name", "email")
  .where("age", gt(18))
  .orderBy("name", "asc")
  .limit(10);

console.log("Query 1:", query1.toSQL());

const query2 = posts
  .select("title", "content")
  .where("published", eq(true))
  .where("authorId", eq(1))
  .orderBy("title", "desc");

console.log("Query 2:", query2.toSQL());

const query3 = users
  .where("name", like("%alice%"))
  .where("id", inList([1, 2, 3]));

console.log("Query 3:", query3.toSQL());

const result = users
  .select("id", "name")
  .execute();

type QueryResult = typeof result;
