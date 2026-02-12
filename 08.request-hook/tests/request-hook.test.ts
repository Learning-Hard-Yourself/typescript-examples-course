import assert from 'node:assert';
import { describe, it, mock } from 'node:test';
import { RequestHook } from '../src/request-hook.js';

describe('RequestHook', () => {
    it('should initialize with idle status', () => {
        const hook = new RequestHook(async () => 'data');
        assert.strictEqual(hook.current.status, 'idle');
        assert.strictEqual(hook.current.data, null);
        assert.strictEqual(hook.current.error, null);
    });

    it('should handle successful execution', async () => {
        const fn = mock.fn(async (arg: string) => `echo ${arg}`);
        const hook = new RequestHook(fn);

        const promise = hook.execute('hello');

        // Check pending state immediately (might need small delay or just check synchronous update)
        // execute() sets state synchronously before await.
        assert.strictEqual(hook.current.status, 'pending');

        await promise;

        assert.strictEqual(hook.current.status, 'success');
        assert.strictEqual(hook.current.data, 'echo hello');
        assert.strictEqual(hook.current.error, null);
        assert.strictEqual(fn.mock.callCount(), 1);
    });

    it('should handle errors', async () => {
        const error = new Error('fail');
        const fn = mock.fn(async () => { throw error; });
        const hook = new RequestHook(fn);

        await hook.execute();

        assert.strictEqual(hook.current.status, 'error');
        assert.strictEqual(hook.current.data, null);
        assert.strictEqual(hook.current.error, error);
    });
});
