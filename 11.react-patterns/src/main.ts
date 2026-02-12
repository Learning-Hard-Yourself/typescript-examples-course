import { Button } from './button.js';
import { List } from './list.js';
import { Select } from './select.js';
import { LinkButton } from './link-button.js';
import { Input } from './input.js';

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
