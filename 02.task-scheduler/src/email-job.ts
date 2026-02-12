import { Job } from './job.js';

export class EmailJob extends Job {
  constructor(id: string, private email: string) {
    super(id);
  }

  process(): void {
    console.log(`📧 Sending email to ${this.email} (Job ${this.id})`);
  }
}
