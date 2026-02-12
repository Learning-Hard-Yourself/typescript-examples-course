export abstract class Job {
  constructor(public id: string) {}

  abstract process(): void;
}
