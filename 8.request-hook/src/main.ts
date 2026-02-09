type Status = 'idle' | 'pending' | 'success' | 'error';

interface State<TData> {
  status: Status;
  data: TData | null;
  error: Error | null;
}

class RequestHook<TFn extends (...args: any[]) => Promise<any>> {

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

const api = {
  getUser: (id: number) => Promise.resolve({ id, name: "Alice" }),

  search: (query: string) => Promise.resolve(["Result 1", "Result 2"])
};

async function Component() {
  const userRequest = new RequestHook(api.getUser);

  await userRequest.execute(1);

  if (userRequest.current.status === 'success') {
    console.log("Render User:", userRequest.current.data?.name.toUpperCase());
  }

  const searchRequest = new RequestHook(api.search);
  await searchRequest.execute("typescript");

  if (searchRequest.current.data) {
    console.log("Found items:", searchRequest.current.data.length);
  }
}

Component();
