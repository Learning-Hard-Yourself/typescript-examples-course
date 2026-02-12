import assert from 'node:assert';
import { describe, it, mock } from 'node:test';
import { command } from '../src/command.js';

describe('CLI Parser', () => {
    it('should parse boolean options', () => {
        const fn = mock.fn();
        const cmd = command('test')
            .option('verbose', { type: 'boolean', short: 'v' })
            .action(fn);

        cmd.parse(['--verbose']);

        assert.strictEqual(fn.mock.callCount(), 1);
        const args = fn.mock.calls[0].arguments;
        assert.deepStrictEqual(args[0], { verbose: true });
    });

    it('should parse string options', () => {
        const fn = mock.fn();
        const cmd = command('test')
            .option('name', { type: 'string' })
            .action(fn);

        cmd.parse(['--name', 'Alice']);

        assert.strictEqual(fn.mock.callCount(), 1);
        assert.deepStrictEqual(fn.mock.calls[0].arguments[0], { name: 'Alice' });
    });

    it('should use default values', () => {
        const fn = mock.fn();
        const cmd = command('test')
            .option('count', { type: 'number', default: 1 })
            .action(fn);

        cmd.parse([]);

        // Check if default value is 1
        // Note: The implementation details might handle defaults differently, 
        // but based on types it should be there.
        // If defaults are only applied if key is missing in parsed options but present in schema...
        // Let's check parser behavior via test.

        assert.deepStrictEqual(fn.mock.calls[0].arguments[0], { count: 1 });
    });

    it('should handle positional arguments', () => {
        const fn = mock.fn();
        const cmd = command('copy')
            .argument('src')
            .argument('dest')
            .action(fn);

        cmd.parse(['file1.txt', 'file2.txt']);

        assert.strictEqual(fn.mock.callCount(), 1);
        // 0 is options, 1 is src, 2 is dest
        assert.strictEqual(fn.mock.calls[0].arguments[1], 'file1.txt');
        assert.strictEqual(fn.mock.calls[0].arguments[2], 'file2.txt');
    });

    it('should generate help text', () => {
        const cmd = command('my-cli')
            .description('A cool CLI')
            .option('force', { type: 'boolean', description: 'Force execution' });

        const help = cmd.help();
        assert.match(help, /Usage: my-cli/);
        assert.match(help, /A cool CLI/);
        assert.match(help, /--force <boolean>/);
    });
});
