import type { ExtractParams, RouteContext } from './types.js';

export interface AuthContext extends RouteContext {
  userId: string;
  role: "admin" | "user";
}

export function defineRoute<TPath extends string, TResponse, TCtx extends RouteContext>(
  path: TPath,
  handler: (params: ExtractParams<TPath>, ctx: TCtx) => TResponse,
  defaultCtx?: NoInfer<TCtx>
): { path: TPath; handler: typeof handler } {
  return { path, handler };
}
