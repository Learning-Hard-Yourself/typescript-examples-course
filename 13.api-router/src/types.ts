export type ExtractParams<T extends string> =
  T extends `${string}:${infer Param}/${infer Rest}`
    ? { [K in Param]: string } & ExtractParams<Rest>
    : T extends `${string}:${infer Param}`
      ? { [K in Param]: string }
      : {};

export type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

export type HandlerName<
  M extends Lowercase<HttpMethod>,
  R extends string
> = `${M}${Capitalize<R>}`;

export interface RouteRegistry {}

export interface RouteContext {
  headers: Record<string, string>;
}

export type RouteHandler<TPath extends string, TResponse> = (
  params: ExtractParams<TPath>,
  ctx: RouteContext
) => TResponse;
