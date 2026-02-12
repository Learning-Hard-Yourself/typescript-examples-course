import { h, t } from './vdom.js';
import { render } from './render.js';

const vdom = h('div', [
    h('h1', [t('Hello')]),
    h('p', [t('World')], { class: 'text-bold' })
], { id: 'app' });

console.log(render(vdom));
