import { Job } from './job.js';

export class DataJob extends Job {
  constructor(id: string, private data: Record<string, any>) {
    super(id);
  }

  process(): void {
    console.log(`💾 Saving data to DB (Job ${this.id})`, this.data);
  }
}
