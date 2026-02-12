import type { State } from './types.js';

export class RequestHook<TFn extends (...args: any[]) => Promise<any>> {

  private args: Parameters<TFn> | null = null;

  private state: State<Awaited<ReturnType<TFn>>> = {
    status: 'idle',
    data: null,
    error: null
  };

  constructor(private fn: TFn) {}

  async execute(...args: Parameters<TFn>): Promise<void> {
    this.args = args;
    this.state.status = 'pending';
    this.state.error = null;

    console.log("⏳ Fetching...");

    try {
      const result = await this.fn(...args);

      this.state.data = result;
      this.state.status = 'success';
      console.log("✅ Success!");
    } catch (err) {
      this.state.error = err as Error;
      this.state.status = 'error';
      console.log("❌ Error!");
    }
  }

  get current() {
    return this.state;
  }
}
