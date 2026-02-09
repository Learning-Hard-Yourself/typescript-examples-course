interface VText {
  type: 'text';
  value: string;
}

interface VElement {
  type: 'element';
  tag: string;
  props?: Record<string, string>;
  children: VNode[];
}

type VNode = VText | VElement;

const h = (tag: string, children: VNode[] = [], props = {}): VElement => ({
  type: 'element', tag, children, props
});

const t = (value: string): VText => ({
  type: 'text', value
});

function render(node: VNode): string {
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

const vdom = h('div', [
    h('h1', [t('Hello')]),
    h('p', [t('World')], { class: 'text-bold' })
], { id: 'app' });

console.log(render(vdom));
