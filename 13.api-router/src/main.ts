import type { ExtractParams, HandlerName, RouteContext } from './types.js';
import { Router } from './router.js';
import { defineRoute, AuthContext } from './define-route.js';

const routes = {
  users: "/api/users",
  userById: "/api/users/:id",
  userPosts: "/api/users/:userId/posts/:postId",
} as const;

const router = new Router();

router
  .get(routes.userById, (params) => {
    console.log(`Fetching user ${params.id}`);
    return { id: params.id, name: "Alice" };
  })
  .get(routes.userPosts, (params) => {
    console.log(`Fetching post ${params.postId} for user ${params.userId}`);
    return { userId: params.userId, postId: params.postId, title: "Hello" };
  })
  .post(routes.users, () => {
    console.log("Creating user");
    return { id: "new-1", name: "Bob" };
  });

type UserIdParams = ExtractParams<typeof routes.userById>;
type UserPostParams = ExtractParams<typeof routes.userPosts>;
type NoParams = ExtractParams<typeof routes.users>;

type GetUsers = HandlerName<"get", "users">;
type PostUsers = HandlerName<"post", "users">;
type DeleteUser = HandlerName<"delete", "user">;

const protectedRoute = defineRoute(
  "/api/admin/:section",
  (params, ctx: AuthContext) => {
    console.log(`Admin ${ctx.userId} accessing ${params.section}`);
    return { allowed: ctx.role === "admin" };
  },
  { headers: {}, userId: "system", role: "admin" }
);

console.log("=== Router Demo ===");
console.log(router.handle("GET", routes.userById, { id: "42" }));
console.log(router.handle("GET", routes.userPosts, { userId: "1", postId: "99" }));
console.log(router.handle("POST", routes.users, {}));
