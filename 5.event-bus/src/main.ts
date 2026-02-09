type Handler<P> = (payload: P) => void;

class EventBus<Events extends Record<string, any>> {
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

interface AppEvents {
  "message": { text: string; from: string };
  "error": { code: number };
  "logout": void;
}

const bus = new EventBus<AppEvents>();

bus.on("message", (data) => {
    console.log(`Received: ${data.text} from ${data.from}`);
});

bus.emit("message", { text: "Hello", from: "Alice" });
