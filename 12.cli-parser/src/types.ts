export type OptionType = "string" | "number" | "boolean";

export type InferOptionType<T extends OptionType> =
  T extends "string" ? string :
  T extends "number" ? number :
  T extends "boolean" ? boolean :
  never;

export type OptionConfig<T extends OptionType = OptionType> = {
  type: T;
  short?: string;
  description?: string;
  default?: InferOptionType<T>;
  required?: boolean;
};

export type OptionsSchema = Record<string, OptionConfig>;

export type InferOptions<T extends OptionsSchema> = {
  [K in keyof T]: T[K]["required"] extends true
    ? InferOptionType<T[K]["type"]>
    : T[K]["default"] extends InferOptionType<T[K]["type"]>
      ? InferOptionType<T[K]["type"]>
      : InferOptionType<T[K]["type"]> | undefined;
};

export type ArgumentConfig = {
  name: string;
  description?: string;
  required?: boolean;
};

export type ParsedArgs = {
  options: Record<string, string | number | boolean | undefined>;
  positional: string[];
};
