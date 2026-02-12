import type { ButtonVariant } from './types.js';

export type PolymorphicButton = {
  as?: "button";
  onClick: () => void;
  href?: never;
  target?: never;
};

export type PolymorphicLink = {
  as: "a";
  href: string;
  target?: "_blank" | "_self";
  onClick?: never;
};

export type PolymorphicProps = (PolymorphicButton | PolymorphicLink) & {
  children: string;
  variant?: ButtonVariant;
};

export function LinkButton(props: PolymorphicProps): string {
  const { variant = "primary", children } = props;
  const classes = `btn btn-${variant}`;

  if (props.as === "a") {
    const targetAttr = props.target ? `target="${props.target}"` : "";
    return `<a href="${props.href}" class="${classes}" ${targetAttr}>${children}</a>`;
  }

  return `<button class="${classes}" onclick="...">${children}</button>`;
}
