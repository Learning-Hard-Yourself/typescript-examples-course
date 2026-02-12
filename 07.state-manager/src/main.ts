import type { AppState, Action } from './types.js';
import { Store } from './store.js';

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
