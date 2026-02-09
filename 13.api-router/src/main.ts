type ExtractParams<T extends string> =
  T extends `${string}:${infer Param}/${infer Rest}`
    ? { [K in Param]: string } & ExtractParams<Rest>
    : T extends `${string}:${infer Param}`
      ? { [K in Param]: string }
      : {};

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

type HandlerName<
  M extends Lowercase<HttpMethod>,
  R extends string
> = `${M}${Capitalize<R>}`;

interface RouteRegistry {}

interface RouteContext {
  headers: Record<string, string>;
}

type RouteHandler<TPath extends string, TResponse> = (
  params: ExtractParams<TPath>,
  ctx: RouteContext
) => TResponse;

function defineRoute<TPath extends string, TResponse, TCtx extends RouteContext>(
  path: TPath,
  handler: (params: ExtractParams<TPath>, ctx: TCtx) => TResponse,
  defaultCtx?: NoInfer<TCtx>
): { path: TPath; handler: typeof handler } {
  return { path, handler };
}

class Router {
  private routes: Map<string, Map<string, Function>> = new Map();

  get<TPath extends string, TResponse>(
    path: TPath,
    handler: RouteHandler<TPath, TResponse>
  ): this {
    this.register("GET", path, handler);
    return this;
  }

  post<TPath extends string, TResponse>(
    path: TPath,
    handler: RouteHandler<TPath, TResponse>
  ): this {
    this.register("POST", path, handler);
    return this;
  }

  put<TPath extends string, TResponse>(
    path: TPath,
    handler: RouteHandler<TPath, TResponse>
  ): this {
    this.register("PUT", path, handler);
    return this;
  }

  delete<TPath extends string, TResponse>(
    path: TPath,
    handler: RouteHandler<TPath, TResponse>
  ): this {
    this.register("DELETE", path, handler);
    return this;
  }

  private register(method: string, path: string, handler: Function): void {
    if (!this.routes.has(method)) {
      this.routes.set(method, new Map());
    }
    this.routes.get(method)!.set(path, handler);
  }

  handle(method: HttpMethod, path: string, rawParams: Record<string, string>): unknown {
    const methodRoutes = this.routes.get(method);
    if (!methodRoutes) throw new Error(`No ${method} routes registered`);

    const handler = methodRoutes.get(path);
    if (!handler) throw new Error(`No handler for ${method} ${path}`);

    const ctx: RouteContext = { headers: {} };
    return handler(rawParams, ctx);
  }
}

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

interface AuthContext extends RouteContext {
  userId: string;
  role: "admin" | "user";
}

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
