import assert from 'node:assert';
import { describe, it } from 'node:test';
import { ConfigValidator } from '../src/config-validator.js';
import { AppEnvironment } from '../src/types.js';

describe('ConfigValidator', () => {
    it('should validate correct configuration', () => {
        const env = {
            NODE_ENV: 'production',
            PORT: '8080',
            DATABASE_URL: 'postgres://user:pass@localhost:5432/db'
        };

        const config = ConfigValidator.validate(env);

        assert.strictEqual(config.nodeEnv, AppEnvironment.PRODUCTION);
        assert.strictEqual(config.port, 8080);
        assert.strictEqual(config.databaseUrl, 'postgres://user:pass@localhost:5432/db');
    });

    it('should use default NODE_ENV if missing', () => {
        const env = {
            PORT: '3000',
            DATABASE_URL: 'postgres://localhost/db'
        };

        const config = ConfigValidator.validate(env);

        assert.strictEqual(config.nodeEnv, AppEnvironment.DEVELOPMENT);
    });

    it('should throw error for invalid NODE_ENV', () => {
        const env = {
            NODE_ENV: 'staging', // Invalid enum value
            PORT: '3000',
            DATABASE_URL: 'postgres://localhost/db'
        };

        assert.throws(() => ConfigValidator.validate(env), /Invalid NODE_ENV: staging/);
    });

    it('should throw error for missing PORT', () => {
        const env = {
            DATABASE_URL: 'postgres://localhost/db'
        };

        assert.throws(() => ConfigValidator.validate(env), /Missing variable: PORT/);
    });

    it('should throw error for invalid PORT (not a number)', () => {
        const env = {
            PORT: 'abc',
            DATABASE_URL: 'postgres://localhost/db'
        };

        assert.throws(() => ConfigValidator.validate(env), /Invalid PORT: Must be a number/);
    });

    it('should throw error for missing DATABASE_URL', () => {
        const env = {
            PORT: '3000'
        };

        assert.throws(() => ConfigValidator.validate(env), /Missing variable: DATABASE_URL/);
    });
});
