import assert from 'node:assert';
import { describe, it, mock } from 'node:test';
import { Store } from '../src/store.js';

interface TestState {
    count: number;
}

type TestAction =
    | { type: 'INC' }
    | { type: 'DEC' }
    | { type: 'SET'; payload: number };

const reducer = (state: TestState, action: TestAction): TestState => {
    switch (action.type) {
        case 'INC': return { count: state.count + 1 };
        case 'DEC': return { count: state.count - 1 };
        case 'SET': return { count: action.payload };
        default: return state;
    }
};

describe('State Manager (Store)', () => {
    it('should initialize with default state', () => {
        const store = new Store(reducer, { count: 0 });
        assert.deepStrictEqual(store.state, { count: 0 });
    });

    it('should update state via dispatch', () => {
        const store = new Store(reducer, { count: 0 });
        store.dispatch({ type: 'INC' });
        assert.deepStrictEqual(store.state, { count: 1 });
    });

    it('should notify subscribers on change', () => {
        const store = new Store(reducer, { count: 10 });
        const listener = mock.fn();

        store.subscribe(listener);
        store.dispatch({ type: 'DEC' });

        assert.strictEqual(listener.mock.callCount(), 1);
        assert.deepStrictEqual(store.state, { count: 9 });
    });

    it('should stop notifying after unsubscribe', () => {
        const store = new Store(reducer, { count: 0 });
        const listener = mock.fn();
        const unsubscribe = store.subscribe(listener);

        store.dispatch({ type: 'INC' }); // Notify
        unsubscribe();
        store.dispatch({ type: 'INC' }); // Should not notify

        assert.strictEqual(listener.mock.callCount(), 1);
        assert.deepStrictEqual(store.state, { count: 2 });
    });

    it('should handle complex state sequences', () => {
        const store = new Store(reducer, { count: 0 });

        store.dispatch({ type: 'SET', payload: 100 });
        assert.deepStrictEqual(store.state, { count: 100 });

        store.dispatch({ type: 'INC' });
        assert.deepStrictEqual(store.state, { count: 101 });
    });
});
