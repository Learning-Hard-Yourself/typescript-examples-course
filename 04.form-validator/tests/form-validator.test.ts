import assert from 'node:assert';
import { describe, it } from 'node:test';
import { Validator } from '../src/validator.js';

interface TestUser {
    username: string;
    age: number;
}

describe('Schema Validator', () => {
    it('should validate valid data', () => {
        const validator = new Validator<TestUser>();

        validator
            .field('username', (val) => typeof val === 'string' ? null : 'Must be a string')
            .field('age', (val) => typeof val === 'number' ? null : 'Must be a number');

        const input = { username: 'alice', age: 30 };
        const result = validator.validate(input);

        assert.deepStrictEqual(result, input);
    });

    it('should collect errors for invalid fields', () => {
        const validator = new Validator<TestUser>();

        validator
            .field('username', (val) => typeof val === 'string' ? null : 'Must be a string')
            .field('age', (val) => typeof val === 'number' && val >= 18 ? null : 'Must be 18+');

        const input = { username: 123, age: 10 }; // Invalid username type, invalid age value

        try {
            validator.validate(input);
            assert.fail('Should have thrown an error');
        } catch (e) {
            const error = e as Error;
            const errors = JSON.parse(error.message);
            assert.strictEqual(errors.username, 'Must be a string');
            assert.strictEqual(errors.age, 'Must be 18+');
        }
    });

    it('should throw error if input is not an object', () => {
        const validator = new Validator<TestUser>();

        assert.throws(() => validator.validate(null), /Expected an object/);
        assert.throws(() => validator.validate('string'), /Expected an object/);
    });

    it('should pass if no rules defined for existing fields', () => {
        const validator = new Validator<TestUser>();
        // No rules added
        const input = { username: 'bob', age: 25 };
        const result = validator.validate(input);
        assert.deepStrictEqual(result, input);
    });
});
