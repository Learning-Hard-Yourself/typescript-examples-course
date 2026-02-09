abstract class Job {
  constructor(public id: string) {}

  abstract process(): void;
}

class EmailJob extends Job {
  constructor(id: string, private email: string) {
    super(id);
  }

  process(): void {
    console.log(`📧 Sending email to ${this.email} (Job ${this.id})`);
  }
}

class DataJob extends Job {
  constructor(id: string, private data: Record<string, any>) {
    super(id);
  }

  process(): void {
    console.log(`💾 Saving data to DB (Job ${this.id})`, this.data);
  }
}

class JobQueue {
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

const queue = new JobQueue();

queue.addJob(new EmailJob('001', 'user@example.com'));
queue.addJob(new DataJob('002', { userId: 55, action: 'login' }));

queue.processAll();
