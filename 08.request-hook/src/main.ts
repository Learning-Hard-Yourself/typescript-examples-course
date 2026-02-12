import { RequestHook } from './request-hook.js';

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
