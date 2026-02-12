import { JobQueue } from './job-queue.js';
import { EmailJob } from './email-job.js';
import { DataJob } from './data-job.js';

const queue = new JobQueue();

queue.addJob(new EmailJob('001', 'user@example.com'));
queue.addJob(new DataJob('002', { userId: 55, action: 'login' }));

queue.processAll();
