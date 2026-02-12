import type { Action, DeepReadonly } from './types.js';

export class Store<T, A = Action> {
  private _state: T;
  private listeners: Set<() => void> = new Set();
  private reducer: (state: T, action: A) => T;

  constructor(reducer: (state: T, action: A) => T, initialState: T) {
    this.reducer = reducer;
    this._state = initialState;
  }

  get state(): DeepReadonly<T> {
    return this._state as DeepReadonly<T>;
  }

  dispatch(action: A): void {
    this._state = this.reducer(this._state, action);
    this.listeners.forEach(fn => fn());
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}
