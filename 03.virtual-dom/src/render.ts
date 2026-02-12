import type { VNode } from './types.js';

export function render(node: VNode): string {
    switch (node.type) {
        case 'text':
            return node.value;

        case 'element':
            const props = node.props
              ? Object.entries(node.props).map(([k, v]) => ` ${k}="${v}"`).join('')
              : '';

            const childrenHtml = node.children.map(render).join('');

            return `<${node.tag}${props}>${childrenHtml}</${node.tag}>`;

        default:
            const _exhaustiveCheck: never = node;
            return _exhaustiveCheck;
    }
}
