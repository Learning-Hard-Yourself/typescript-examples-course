export interface VText {
  type: 'text';
  value: string;
}

export interface VElement {
  type: 'element';
  tag: string;
  props?: Record<string, string>;
  children: VNode[];
}

export type VNode = VText | VElement;
