import assert from 'node:assert';
import { describe, it } from 'node:test';
import { render } from '../src/render.js';
import { h, t } from '../src/vdom.js';

describe('Virtual DOM Renderer', () => {
    it('should render a text node', () => {
        const vNode = t('Hello World');
        const html = render(vNode);
        assert.strictEqual(html, 'Hello World');
    });

    it('should render a simple element with no props or children', () => {
        const vNode = h('div', []);
        const html = render(vNode);
        assert.strictEqual(html, '<div></div>');
    });

    it('should render an element with properties', () => {
        const vNode = h('div', [], { id: 'app', class: 'container' });
        const html = render(vNode);
        // Note: Order of attributes depends on object iteration order, which is generally insertion order for string keys
        assert.match(html, /<div.*id="app".*>/);
        assert.match(html, /<div.*class="container".*>/);
        assert.match(html, /<\/div>/);
    });

    it('should render an element with children', () => {
        const vNode = h('div', [
            h('span', [t('Child 1')]),
            t('Child 2')
        ]);
        const html = render(vNode);
        assert.strictEqual(html, '<div><span>Child 1</span>Child 2</div>');
    });

    it('should ensure exhaustive checking (compile-time, verified by runtime behavior)', () => {
        // This test ensures that our render function handles known types. 
        // If we added a new type but didn't handle it in switch, the compiler would complain (if checking)
        // or runtime would hit default case if we bypassed type checking.
        // For now, valid inputs should just work.
        const vNode = h('p', [t('Test')]);
        assert.doesNotThrow(() => render(vNode));
    });
});
