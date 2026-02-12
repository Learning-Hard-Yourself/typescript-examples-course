import assert from 'node:assert';
import { describe, it } from 'node:test';
import { fail, ok } from '../src/constructors.js';
import { flatMap, map, match } from '../src/operators.js';

describe('Result Pattern', () => {
    describe('constructors', () => {
        it('ok() should create a Success result', () => {
            const result = ok(42);
            assert.strictEqual(result.ok, true);
            assert.strictEqual(result.value, 42);
        });

        it('fail() should create a Failure result', () => {
            const error = new Error('boom');
            const result = fail(error);
            assert.strictEqual(result.ok, false);
            assert.strictEqual(result.error, error);
        });
    });

    describe('operators', () => {
        it('map() should transform Success value', () => {
            const result = ok(10);
            const mapped = map(result, (n) => n * 2);

            assert.strictEqual(mapped.ok, true);
            if (mapped.ok) { // Type guard check
                assert.strictEqual(mapped.value, 20);
            }
        });

        it('map() should ignore Failure', () => {
            const error = new Error('fail');
            const result = fail(error);
            const mapped = map(result, (n: number) => n * 2);

            assert.strictEqual(mapped.ok, false);
            if (!mapped.ok) {
                assert.strictEqual(mapped.error, error);
            }
        });

        it('flatMap() should chain Success results', () => {
            const result = ok(10);
            const chained = flatMap(result, (n) => ok(n.toString()));

            assert.strictEqual(chained.ok, true);
            if (chained.ok) {
                assert.strictEqual(chained.value, "10");
            }
        });

        it('match() should execute correct branch', () => {
            const success = ok('yes');
            const failure = fail('no');

            const val1 = match(success, {
                ok: (v) => v.toUpperCase(),
                fail: (e) => 'error'
            });

            const val2 = match(failure, {
                ok: (v) => 'success',
                fail: (e) => e.toUpperCase()
            });

            assert.strictEqual(val1, 'YES');
            assert.strictEqual(val2, 'NO');
        });
    });
});
