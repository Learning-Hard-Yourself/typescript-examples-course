import assert from 'node:assert';
import { describe, it } from 'node:test';
import { QueryBuilder } from '../src/query-builder.js';

interface User {
    id: number;
    name: string;
    active: boolean;
    age: number;
}

describe('QueryBuilder', () => {
    it('should generate basic SELECT *', () => {
        const qb = new QueryBuilder<User>('users');
        assert.strictEqual(qb.toSQL(), 'SELECT * FROM users');
    });

    it('should select specific columns', () => {
        // selecting columns creates a NEW builder instance
        const qb = new QueryBuilder<User>('users').select('id', 'name');
        assert.strictEqual(qb.toSQL(), 'SELECT id, name FROM users');
    });

    it('should add WHERE conditions', () => {
        const qb = new QueryBuilder<User>('users')
            .where('active', { op: 'eq', value: true })
            .where('age', { op: 'gt', value: 18 });

        const sql = qb.toSQL();
        assert.match(sql, /WHERE active = true/);
        assert.match(sql, /AND age > 18/);
    });

    it('should add ORDER BY and LIMIT', () => {
        const qb = new QueryBuilder<User>('users')
            .orderBy('name', 'asc')
            .limit(10);

        const sql = qb.toSQL();
        assert.match(sql, /ORDER BY name ASC/);
        assert.match(sql, /LIMIT 10/);
    });

    it('should handle complex queries', () => {
        const qb = new QueryBuilder<User>('users')
            .select('name')
            .where('id', { op: 'in', value: [1, 2, 3] })
            .orderBy('id', 'desc');

        const sql = qb.toSQL();
        assert.strictEqual(sql, 'SELECT name FROM users WHERE id IN (1, 2, 3) ORDER BY id DESC');
    });
});
