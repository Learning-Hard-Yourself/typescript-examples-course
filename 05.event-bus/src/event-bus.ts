import type { Handler } from './types.js';

export class EventBus<Events extends Record<string, any>> {
  private listeners: Map<keyof Events, Handler<any>[]> = new Map();

  on<K extends keyof Events>(key: K, handler: Handler<Events[K]>): void {
    const handlers = this.listeners.get(key) || [];
    handlers.push(handler);
    this.listeners.set(key, handlers);
  }

  emit<K extends keyof Events>(key: K, payload: Events[K]): void {
    const handlers = this.listeners.get(key);
    if (handlers) {
      handlers.forEach(fn => fn(payload));
    }
  }
}
