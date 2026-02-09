type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K];
};

type Action =
  | { type: 'INCREMENT'; payload: number }
  | { type: 'DECREMENT'; payload: number }
  | { type: 'SET_USER'; payload: { name: string } }
  | { type: 'RESET' };

class Store<T> {
  private _state: T;
  private listeners: Set<() => void> = new Set();
  private reducer: (state: T, action: Action) => T;

  constructor(reducer: (state: T, action: Action) => T, initialState: T) {
    this.reducer = reducer;
    this._state = initialState;
  }

  get state(): DeepReadonly<T> {
    return this._state as DeepReadonly<T>;
  }

  dispatch(action: Action): void {
    this._state = this.reducer(this._state, action);
    this.listeners.forEach(fn => fn());
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}

interface AppState {
  count: number;
  user: { name: string; settings: { theme: string } };
}

const initialState: AppState = {
  count: 0,
  user: { name: "Alice", settings: { theme: "dark" } }
};

const reducer = (state: AppState, action: Action): AppState => {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + action.payload };
    case 'DECREMENT':
      return { ...state, count: state.count - action.payload };
    case 'SET_USER':
      return { ...state, user: { ...state.user, name: action.payload.name } };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

const store = new Store(reducer, initialState);

const unsubscribe = store.subscribe(() => {
  console.log('State updated:', store.state);
});

store.dispatch({ type: 'INCREMENT', payload: 5 });
store.dispatch({ type: 'SET_USER', payload: { name: "Bob" } });

// @ts-expect-error DeepReadonly prevents mutation
store.state.user.settings.theme = "light";

unsubscribe();
