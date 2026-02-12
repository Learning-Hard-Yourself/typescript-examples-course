import assert from 'node:assert';
import { describe, it } from 'node:test';
import { JobQueue } from '../src/job-queue.js';
import { Job } from '../src/job.js';

// Mock Job implementation for testing
class TestJob extends Job {
    public processed = false;

    constructor(id: string) {
        super(id);
    }

    process(): void {
        this.processed = true;
    }
}

describe('JobQueue', () => {
    it('should start empty', () => {
        const queue = new JobQueue();
        assert.strictEqual(queue.pendingCount, 0);
    });

    it('should add jobs to the queue', () => {
        const queue = new JobQueue();
        const job1 = new TestJob('1');
        const job2 = new TestJob('2');

        queue.addJob(job1);
        queue.addJob(job2);

        assert.strictEqual(queue.pendingCount, 2);
    });

    it('should process all jobs', () => {
        const queue = new JobQueue();
        const job1 = new TestJob('1');
        const job2 = new TestJob('2');

        queue.addJob(job1);
        queue.addJob(job2);

        queue.processAll();

        assert.strictEqual(queue.pendingCount, 0);
        assert.strictEqual(job1.processed, true);
        assert.strictEqual(job2.processed, true);
    });
});
