type Merge<A, B> = Omit<A, keyof B> & B;

type HTMLButtonProps = {
  onClick?: (event: MouseEvent) => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
  children?: unknown;
};

type HTMLAnchorProps = {
  href?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  rel?: string;
  className?: string;
  children?: unknown;
};

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type BaseButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
};

type ButtonProps = Merge<HTMLButtonProps, BaseButtonProps>;

function Button(props: ButtonProps): string {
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

type ListProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => string;
  keyExtractor: (item: T) => string | number;
  emptyMessage?: string;
};

function List<T>(props: ListProps<T>): string {
  const { items, renderItem, keyExtractor, emptyMessage = "No items" } = props;

  if (items.length === 0) {
    return `<div class="empty">${emptyMessage}</div>`;
  }

  const listItems = items
    .map((item, index) =>
      `<li key="${keyExtractor(item)}">${renderItem(item, index)}</li>`
    )
    .join("\n");

  return `<ul class="list">\n${listItems}\n</ul>`;
}

type SelectProps<T> = {
  options: T[];
  value: T | null;
  onChange: (value: T) => void;
  getLabel: (option: T) => string;
  getValue: (option: T) => string | number;
  placeholder?: string;
};

function Select<T>(props: SelectProps<T>): string {
  const { options, value, getLabel, getValue, placeholder = "Select..." } = props;

  const optionElements = options
    .map(opt => {
      const selected = value !== null && getValue(opt) === getValue(value);
      return `<option value="${getValue(opt)}" ${selected ? "selected" : ""}>
        ${getLabel(opt)}
      </option>`;
    })
    .join("\n");

  return `<select>
    <option value="">${placeholder}</option>
    ${optionElements}
  </select>`;
}

type PolymorphicButton = {
  as?: "button";
  onClick: () => void;
  href?: never;
  target?: never;
};

type PolymorphicLink = {
  as: "a";
  href: string;
  target?: "_blank" | "_self";
  onClick?: never;
};

type PolymorphicProps = (PolymorphicButton | PolymorphicLink) & {
  children: string;
  variant?: ButtonVariant;
};

function LinkButton(props: PolymorphicProps): string {
  const { variant = "primary", children } = props;
  const classes = `btn btn-${variant}`;

  if (props.as === "a") {
    const targetAttr = props.target ? `target="${props.target}"` : "";
    return `<a href="${props.href}" class="${classes}" ${targetAttr}>${children}</a>`;
  }

  return `<button class="${classes}" onclick="...">${children}</button>`;
}

type InputType = "text" | "email" | "password" | "number";

type TextInputProps = {
  type: "text" | "email" | "password";
  value: string;
  onChange: (value: string) => void;
  checked?: never;
};

type NumberInputProps = {
  type: "number";
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  checked?: never;
};

type CheckboxProps = {
  type: "checkbox";
  checked: boolean;
  onChange: (checked: boolean) => void;
  value?: never;
};

type InputProps = (TextInputProps | NumberInputProps | CheckboxProps) & {
  name: string;
  label?: string;
  disabled?: boolean;
};

function Input(props: InputProps): string {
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

const themeConfig = {
  colors: {
    primary: "#3b82f6",
    secondary: "#6b7280",
    danger: "#ef4444",
  },
  spacing: {
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
  },
  borderRadius: "0.375rem",
} satisfies {
  colors: Record<string, string>;
  spacing: Record<string, string>;
  borderRadius: string;
};

type Theme = typeof themeConfig;
type ColorKey = keyof Theme["colors"];

console.log("=== React Component Patterns Demo ===\n");

console.log("1. Button with intersection types:");
console.log(Button({
  variant: "primary",
  size: "lg",
  children: "Click me",
  disabled: false,
}));

console.log("\n2. Generic List component:");
const users = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
];

console.log(List({
  items: users,
  renderItem: (user) => `${user.name} (${user.email})`,
  keyExtractor: (user) => user.id,
}));

console.log("\n3. Generic Select component:");
const countries = [
  { code: "US", name: "United States" },
  { code: "UK", name: "United Kingdom" },
  { code: "CA", name: "Canada" },
];

console.log(Select({
  options: countries,
  value: countries[0],
  onChange: (country) => console.log("Selected:", country.name),
  getLabel: (c) => c.name,
  getValue: (c) => c.code,
}));

console.log("\n4. Polymorphic LinkButton:");
console.log(LinkButton({
  as: "a",
  href: "/about",
  target: "_blank",
  children: "Learn More",
  variant: "secondary",
}));

console.log(LinkButton({
  onClick: () => console.log("clicked"),
  children: "Submit",
  variant: "primary",
}));

console.log("\n5. Discriminated union Input:");
console.log(Input({
  type: "text",
  name: "username",
  label: "Username",
  value: "john_doe",
  onChange: (v) => console.log(v),
}));

console.log(Input({
  type: "checkbox",
  name: "remember",
  label: "Remember me",
  checked: true,
  onChange: (v) => console.log(v),
}));

console.log("\n6. Theme config with satisfies:");
console.log("Primary color:", themeConfig.colors.primary);
console.log("Medium spacing:", themeConfig.spacing.md);
