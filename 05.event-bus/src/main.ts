import type { AppEvents } from './types.js';
import { EventBus } from './event-bus.js';

const bus = new EventBus<AppEvents>();

bus.on("message", (data) => {
    console.log(`Received: ${data.text} from ${data.from}`);
});

bus.emit("message", { text: "Hello", from: "Alice" });
