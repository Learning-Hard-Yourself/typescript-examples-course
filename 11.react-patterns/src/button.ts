import type { Merge, HTMLButtonProps, BaseButtonProps } from './types.js';

export type ButtonProps = Merge<HTMLButtonProps, BaseButtonProps>;

export function Button(props: ButtonProps): string {
  const {
    variant = "primary",
    size = "md",
    isLoading = false,
    disabled,
    children,
    ...rest
  } = props;

  const classes = [
    "btn",
    `btn-${variant}`,
    `btn-${size}`,
    isLoading ? "btn-loading" : "",
    disabled ? "btn-disabled" : "",
  ].filter(Boolean).join(" ");

  return `<button class="${classes}" ${disabled ? "disabled" : ""}>
    ${isLoading ? "Loading..." : children}
  </button>`;
}
