export type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};

export type Action =
  | { type: 'INCREMENT'; payload: number }
  | { type: 'DECREMENT'; payload: number }
  | { type: 'SET_USER'; payload: { name: string } }
  | { type: 'RESET' };

export interface AppState {
  count: number;
  user: { name: string; settings: { theme: string } };
}
