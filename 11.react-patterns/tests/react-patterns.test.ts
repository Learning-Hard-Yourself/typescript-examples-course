import assert from 'node:assert';
import { describe, it } from 'node:test';
import { Button } from '../src/button.js';
import { Input } from '../src/input.js';
import { List } from '../src/list.js';

describe('React Patterns (Components)', () => {
    describe('Button', () => {
        it('should render button with default classes', () => {
            const html = Button({ children: 'Click me' });
            assert.match(html, /class="btn btn-primary btn-md"/);
            assert.match(html, /Click me/);
        });

        it('should render loading state', () => {
            const html = Button({ children: 'Click me', isLoading: true });
            assert.match(html, /class=".*btn-loading"/);
            assert.match(html, /Loading.../);
        });

        it('should render disabled state', () => {
            const html = Button({ children: 'Click me', disabled: true });
            assert.match(html, /class=".*btn-disabled"/);
            assert.match(html, /disabled/);
        });
    });

    describe('List', () => {
        it('should render a list of items', () => {
            const items = ['Apple', 'Banana'];
            const html = List({
                items,
                keyExtractor: (item) => item,
                renderItem: (item) => `<span>${item}</span>`
            });

            assert.match(html, /<ul class="list">/);
            assert.match(html, /<li key="Apple"><span>Apple<\/span><\/li>/);
            assert.match(html, /<li key="Banana"><span>Banana<\/span><\/li>/);
        });

        it('should render empty message', () => {
            const html = List({
                items: [],
                keyExtractor: (item: string) => item,
                renderItem: (item) => item,
                emptyMessage: 'No fruit'
            });
            assert.match(html, /<div class="empty">No fruit<\/div>/);
        });
    });

    describe('Input', () => {
        it('should render text input', () => {
            const html = Input({
                type: 'text',
                name: 'username',
                value: 'john',
                onChange: () => { }
            });
            assert.match(html, /<input type="text" name="username" value="john"  \/>/);
        });

        it('should render checkbox', () => {
            const html = Input({
                type: 'checkbox',
                name: 'agree',
                checked: true,
                onChange: () => { }
            });
            assert.match(html, /<input type="checkbox" name="agree" checked  \/>/);
        });
    });
});
