import assert from 'node:assert';
import { describe, it, mock } from 'node:test';
import { EventBus } from '../src/event-bus.js';

interface TestEvents {
    "user:login": { userId: string };
    "app:error": { code: number; message: string };
    "simple:action": void;
}

describe('Event Bus', () => {
    it('should call listeners when event is emitted', () => {
        const bus = new EventBus<TestEvents>();
        const handler = mock.fn();

        bus.on('user:login', handler);
        bus.emit('user:login', { userId: '123' });

        assert.strictEqual(handler.mock.callCount(), 1);
        assert.deepStrictEqual(handler.mock.calls[0].arguments, [{ userId: '123' }]);
    });

    it('should support multiple listeners for the same event', () => {
        const bus = new EventBus<TestEvents>();
        const handler1 = mock.fn();
        const handler2 = mock.fn();

        bus.on('app:error', handler1);
        bus.on('app:error', handler2);

        const payload = { code: 500, message: 'Server Error' };
        bus.emit('app:error', payload);

        assert.strictEqual(handler1.mock.callCount(), 1);
        assert.strictEqual(handler2.mock.callCount(), 1);
        assert.deepStrictEqual(handler1.mock.calls[0].arguments, [payload]);
        assert.deepStrictEqual(handler2.mock.calls[0].arguments, [payload]);
    });

    it('should handle events with no payload (void)', () => {
        const bus = new EventBus<TestEvents>();
        const handler = mock.fn();

        bus.on('simple:action', handler);
        bus.emit('simple:action', undefined);

        assert.strictEqual(handler.mock.callCount(), 1);
    });

    it('should not crash if emitting event with no listeners', () => {
        const bus = new EventBus<TestEvents>();
        assert.doesNotThrow(() => {
            bus.emit('user:login', { userId: '404' });
        });
    });

    it('should isolate events (emitting A does not trigger B)', () => {
        const bus = new EventBus<TestEvents>();
        const handlerA = mock.fn();
        const handlerB = mock.fn();

        bus.on('user:login', handlerA);
        bus.on('app:error', handlerB);

        bus.emit('user:login', { userId: '1' });

        assert.strictEqual(handlerA.mock.callCount(), 1);
        assert.strictEqual(handlerB.mock.callCount(), 0);
    });
});
