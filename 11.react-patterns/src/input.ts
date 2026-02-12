export type TextInputProps = {
  type: "text" | "email" | "password";
  value: string;
  onChange: (value: string) => void;
  checked?: never;
};

export type NumberInputProps = {
  type: "number";
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  checked?: never;
};

export type CheckboxProps = {
  type: "checkbox";
  checked: boolean;
  onChange: (checked: boolean) => void;
  value?: never;
};

export type InputProps = (TextInputProps | NumberInputProps | CheckboxProps) & {
  name: string;
  label?: string;
  disabled?: boolean;
};

export function Input(props: InputProps): string {
  const { name, label, disabled = false } = props;

  const labelElement = label ? `<label for="${name}">${label}</label>` : "";
  const disabledAttr = disabled ? "disabled" : "";

  if (props.type === "checkbox") {
    const checkedAttr = props.checked ? "checked" : "";
    return `${labelElement}<input type="checkbox" name="${name}" ${checkedAttr} ${disabledAttr} />`;
  }

  if (props.type === "number") {
    const minAttr = props.min !== undefined ? `min="${props.min}"` : "";
    const maxAttr = props.max !== undefined ? `max="${props.max}"` : "";
    return `${labelElement}<input type="number" name="${name}" value="${props.value}" ${minAttr} ${maxAttr} ${disabledAttr} />`;
  }

  return `${labelElement}<input type="${props.type}" name="${name}" value="${props.value}" ${disabledAttr} />`;
}
