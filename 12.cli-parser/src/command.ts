import type { OptionType, OptionConfig, OptionsSchema, InferOptions, ArgumentConfig } from './types.js';
import { parseArgv } from './parser.js';

export class Command<
  TOptions extends OptionsSchema = {},
  TArgs extends ArgumentConfig[] = []
> {
  private name: string;
  private desc: string = "";
  private optionsSchema: TOptions = {} as TOptions;
  private argsConfig: TArgs = [] as unknown as TArgs;
  private handler?: (
    options: InferOptions<TOptions>,
    ...args: string[]
  ) => void;

  constructor(name: string) {
    this.name = name;
  }

  description(desc: string): this {
    this.desc = desc;
    return this;
  }

  option<
    K extends string,
    T extends OptionType
  >(
    name: K,
    config: OptionConfig<T>
  ): Command<TOptions & Record<K, OptionConfig<T>>, TArgs> {
    const newSchema = {
      ...this.optionsSchema,
      [name]: config,
    } as TOptions & Record<K, OptionConfig<T>>;

    const newCmd = new Command<
      TOptions & Record<K, OptionConfig<T>>,
      TArgs
    >(this.name);
    newCmd.desc = this.desc;
    newCmd.optionsSchema = newSchema;
    newCmd.argsConfig = this.argsConfig;
    return newCmd;
  }

  argument<N extends string>(
    name: N,
    config?: Omit<ArgumentConfig, "name">
  ): Command<TOptions, [...TArgs, ArgumentConfig & { name: N }]> {
    const argConfig: ArgumentConfig & { name: N } = {
      name,
      ...config,
    };

    const newCmd = new Command<
      TOptions,
      [...TArgs, ArgumentConfig & { name: N }]
    >(this.name);
    newCmd.desc = this.desc;
    newCmd.optionsSchema = this.optionsSchema;
    newCmd.argsConfig = [...this.argsConfig, argConfig] as [...TArgs, ArgumentConfig & { name: N }];
    return newCmd;
  }

  action(
    handler: (options: InferOptions<TOptions>, ...args: string[]) => void
  ): this {
    this.handler = handler;
    return this;
  }

  parse(argv: string[]): void {
    const { options, positional } = parseArgv(argv, this.optionsSchema);

    const typedOptions = options as InferOptions<TOptions>;

    if (this.handler) {
      this.handler(typedOptions, ...positional);
    }
  }

  help(): string {
    let output = `Usage: ${this.name}`;

    if (this.argsConfig.length > 0) {
      output += " " + this.argsConfig
        .map(a => a.required ? `<${a.name}>` : `[${a.name}]`)
        .join(" ");
    }

    output += " [options]\n";

    if (this.desc) {
      output += `\n${this.desc}\n`;
    }

    const optionEntries = Object.entries(this.optionsSchema);
    if (optionEntries.length > 0) {
      output += "\nOptions:\n";
      for (const [name, config] of optionEntries) {
        const short = config.short ? `-${config.short}, ` : "    ";
        const def = config.default !== undefined
          ? ` (default: ${config.default})`
          : "";
        const req = config.required ? " [required]" : "";
        output += `  ${short}--${name} <${config.type}>${def}${req}\n`;
        if (config.description) {
          output += `      ${config.description}\n`;
        }
      }
    }

    return output;
  }
}

export function command(name: string): Command {
  return new Command(name);
}

export function createProgram(): Command;
export function createProgram(name: string): Command;
export function createProgram(name: string, version: string): Command;
export function createProgram(name?: string, version?: string): Command {
  const cmd = new Command(name ?? "program");
  if (version) {
    return cmd.option("version", {
      type: "boolean",
      short: "V",
      description: `Show version (${version})`,
    });
  }
  return cmd;
}
