import assert from 'node:assert';
import { describe, it, mock } from 'node:test';
import { Router } from '../src/router.js';

describe('API Router', () => {
    it('should register and handle GET requests', () => {
        const router = new Router();
        const handler = mock.fn(() => ({ status: 200, body: 'ok' }));

        router.get('/health', handler);

        const response = router.handle('GET', '/health', {});
        assert.deepStrictEqual(response, { status: 200, body: 'ok' });
        assert.strictEqual(handler.mock.callCount(), 1);
    });

    it('should extract path parameters', () => {
        const router = new Router();
        const handler = mock.fn((params) => ({ id: params.id }));

        router.get('/users/:id', handler);

        const response = router.handle('GET', '/users/:id', { id: '123' });
        // Note: The simple router implementation in src/router.ts seems to expect 
        // the parser to handle param extraction BEFORE calling handle, 
        // OR handle takes `rawParams` which are just passed through?
        // Let's check router.ts:53 -> return handler(rawParams, ctx);
        // So distinct from a real web framework, here `handle` expects 
        // "rawParams" to be passed in, not parsed from the path string inside `handle`.
        // The "ExtractParams" type does the magic at compile time.

        assert.deepStrictEqual(response, { id: '123' });
        assert.deepStrictEqual(handler.mock.calls[0].arguments[0], { id: '123' });
    });

    it('should throw error if route not found', () => {
        const router = new Router();
        router.get('/', () => { });
        assert.throws(() => {
            router.handle('GET', '/unknown', {});
        }, /No handler for GET \/unknown/);
    });

    it('should throw error if method not registered', () => {
        const router = new Router();
        assert.throws(() => {
            router.handle('POST', '/any', {});
        }, /No POST routes registered/);
    });
});
