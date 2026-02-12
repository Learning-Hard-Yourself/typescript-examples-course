export type Handler<P> = (payload: P) => void;

export interface AppEvents {
  "message": { text: string; from: string };
  "error": { code: number };
  "logout": void;
}
