import type { HttpMethod, RouteContext } from './types.js';

export class Router {
  private routes: Map<string, Map<string, Function>> = new Map();

  get<TPath extends string, TResponse>(
    path: TPath,
    handler: (params: import('./types.js').ExtractParams<TPath>, ctx: RouteContext) => TResponse
  ): this {
    this.register("GET", path, handler);
    return this;
  }

  post<TPath extends string, TResponse>(
    path: TPath,
    handler: (params: import('./types.js').ExtractParams<TPath>, ctx: RouteContext) => TResponse
  ): this {
    this.register("POST", path, handler);
    return this;
  }

  put<TPath extends string, TResponse>(
    path: TPath,
    handler: (params: import('./types.js').ExtractParams<TPath>, ctx: RouteContext) => TResponse
  ): this {
    this.register("PUT", path, handler);
    return this;
  }

  delete<TPath extends string, TResponse>(
    path: TPath,
    handler: (params: import('./types.js').ExtractParams<TPath>, ctx: RouteContext) => TResponse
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
