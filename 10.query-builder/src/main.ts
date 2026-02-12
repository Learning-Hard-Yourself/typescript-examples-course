import type { Schema, InferSchema } from './types.js';
import { eq, gt, like, inList } from './conditions.js';
import { createTable } from './query-builder.js';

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
