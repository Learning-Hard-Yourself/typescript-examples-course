import assert from 'node:assert';
import { describe, it } from 'node:test';
import 'reflect-metadata';
import { Container } from '../src/container.js';
import { Injectable } from '../src/injectable.js';

describe('Dependency Injection Container', () => {
    // Clear container instances before each test if possible, 
    // but Container.instances is private static. 
    // We can use unique classes for each test to avoid state pollution.

    it('should resolve a simple class with no dependencies', () => {
        @Injectable()
        class SimpleService {
            getValue() { return 'simple'; }
        }

        const instance = Container.resolve(SimpleService);
        assert.ok(instance instanceof SimpleService);
        assert.strictEqual(instance.getValue(), 'simple');
    });

    it('should resolve dependencies recursively', () => {
        @Injectable()
        class Logger {
            log() { return 'logged'; }
        }

        @Injectable()
        class UserService {
            constructor(public logger: Logger) { }
        }

        const user = Container.resolve(UserService);
        assert.ok(user instanceof UserService);
        assert.ok(user.logger instanceof Logger);
        assert.strictEqual(user.logger.log(), 'logged');
    });

    it('should return singleton instances', () => {
        @Injectable()
        class SharedService { }

        const instance1 = Container.resolve(SharedService);
        const instance2 = Container.resolve(SharedService);

        assert.strictEqual(instance1, instance2);
    });

    it('should handle nested dependencies', () => {
        @Injectable()
        class Config { getPort() { return 8080; } }

        @Injectable()
        class Database { constructor(public config: Config) { } }

        @Injectable()
        class App { constructor(public db: Database) { } }

        const app = Container.resolve(App);
        assert.ok(app instanceof App);
        assert.ok(app.db instanceof Database);
        assert.ok(app.db.config instanceof Config);
        assert.strictEqual(app.db.config.getPort(), 8080);
    });
});
