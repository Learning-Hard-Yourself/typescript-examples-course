import type { VElement, VText, VNode } from './types.js';

export const h = (tag: string, children: VNode[] = [], props = {}): VElement => ({
  type: 'element', tag, children, props
});

export const t = (value: string): VText => ({
  type: 'text', value
});
