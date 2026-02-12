import { Job } from './job.js';

export class JobQueue {
  private jobs: Job[] = [];

  addJob(job: Job): void {
    this.jobs.push(job);
    console.log(`Job ${job.id} added. Queue size: ${this.jobs.length}`);
  }

  processAll(): void {
    console.log("🚀 Custom Runner processing jobs...");

    while (this.jobs.length > 0) {
      const job = this.jobs.shift();
      if (job) {
        job.process();
      }
    }

    console.log("✅ All jobs finished.");
  }

  get pendingCount(): number {
      return this.jobs.length;
  }
}
