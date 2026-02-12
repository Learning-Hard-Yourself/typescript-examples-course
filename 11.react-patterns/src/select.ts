export type SelectProps<T> = {
  options: T[];
  value: T | null;
  onChange: (value: T) => void;
  getLabel: (option: T) => string;
  getValue: (option: T) => string | number;
  placeholder?: string;
};

export function Select<T>(props: SelectProps<T>): string {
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
