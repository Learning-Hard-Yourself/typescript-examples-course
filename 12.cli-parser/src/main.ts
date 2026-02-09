type OptionType = "string" | "number" | "boolean";

type InferOptionType<T extends OptionType> =
  T extends "string" ? string :
  T extends "number" ? number :
  T extends "boolean" ? boolean :
  never;

type OptionConfig<T extends OptionType = OptionType> = {
  type: T;
  short?: string;
  description?: string;
  default?: InferOptionType<T>;
  required?: boolean;
};

type OptionsSchema = Record<string, OptionConfig>;

type InferOptions<T extends OptionsSchema> = {
  [K in keyof T]: T[K]["required"] extends true
    ? InferOptionType<T[K]["type"]>
    : T[K]["default"] extends InferOptionType<T[K]["type"]>
      ? InferOptionType<T[K]["type"]>
      : InferOptionType<T[K]["type"]> | undefined;
};

type ArgumentConfig = {
  name: string;
  description?: string;
  required?: boolean;
};

type ParsedArgs = {
  options: Record<string, string | number | boolean | undefined>;
  positional: string[];
};

function parseArgv(
  argv: string[],
  optionsSchema: OptionsSchema
): ParsedArgs {
  const options: ParsedArgs["options"] = {};
  const positional: string[] = [];

  let i = 0;
  while (i < argv.length) {
    const arg = argv[i];

    if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const config = optionsSchema[key];

      if (config?.type === "boolean") {
        options[key] = true;
        i++;
      } else if (config && i + 1 < argv.length) {
        const value = argv[i + 1];
        options[key] = config.type === "number" ? Number(value) : value;
        i += 2;
      } else {
        i++;
      }
    } else if (arg.startsWith("-")) {
      const short = arg.slice(1);
      const entry = Object.entries(optionsSchema)
        .find(([, c]) => c.short === short);

      if (entry) {
        const [key, config] = entry;
        if (config.type === "boolean") {
          options[key] = true;
          i++;
        } else if (i + 1 < argv.length) {
          const value = argv[i + 1];
          options[key] = config.type === "number" ? Number(value) : value;
          i += 2;
        } else {
          i++;
        }
      } else {
        i++;
      }
    } else {
      positional.push(arg);
      i++;
    }
  }

  for (const [key, config] of Object.entries(optionsSchema)) {
    if (options[key] === undefined && config.default !== undefined) {
      options[key] = config.default;
    }
  }

  return { options, positional };
}

class Command<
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

function command(name: string): Command {
  return new Command(name);
}

function createProgram(): Command;
function createProgram(name: string): Command;
function createProgram(name: string, version: string): Command;
function createProgram(name?: string, version?: string): Command {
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

console.log("=== Type-Safe CLI Parser Demo ===\n");

const buildCommand = command("build")
  .description("Build the project for production")
  .option("outDir", {
    type: "string",
    short: "o",
    description: "Output directory",
    default: "dist",
  })
  .option("minify", {
    type: "boolean",
    short: "m",
    description: "Minify the output",
    default: true,
  })
  .option("sourcemap", {
    type: "boolean",
    description: "Generate sourcemaps",
    default: false,
  })
  .option("target", {
    type: "string",
    short: "t",
    description: "Build target",
    required: true,
  })
  .argument("entry", { description: "Entry file", required: true })
  .action((options, entry) => {
    console.log("Building project...");
    console.log("  Entry:", entry);
    console.log("  Output:", options.outDir);
    console.log("  Minify:", options.minify);
    console.log("  Sourcemap:", options.sourcemap);
    console.log("  Target:", options.target);
  });

console.log("Help output:");
console.log(buildCommand.help());

console.log("\n--- Running: build src/index.ts --target es2022 -m ---\n");
buildCommand.parse(["src/index.ts", "--target", "es2022", "-m"]);

console.log("\n--- Running: build app.ts --outDir out --sourcemap --target node ---\n");
buildCommand.parse(["app.ts", "--outDir", "out", "--sourcemap", "--target", "node"]);

const serveCommand = command("serve")
  .description("Start development server")
  .option("port", {
    type: "number",
    short: "p",
    description: "Port number",
    default: 3000,
  })
  .option("host", {
    type: "string",
    short: "H",
    description: "Host address",
    default: "localhost",
  })
  .option("open", {
    type: "boolean",
    description: "Open browser",
    default: false,
  })
  .action((options) => {
    console.log(`Server starting at http://${options.host}:${options.port}`);
    if (options.open) {
      console.log("Opening browser...");
    }
  });

console.log("\n--- Running: serve -p 8080 --open ---\n");
serveCommand.parse(["-p", "8080", "--open"]);

console.log("\n=== Function Overloads Demo ===\n");

function format(value: string): string;
function format(value: number): string;
function format(value: boolean): string;
function format(value: string | number | boolean): string {
  if (typeof value === "string") return `"${value}"`;
  if (typeof value === "number") return value.toFixed(2);
  return value ? "yes" : "no";
}

console.log("format('hello'):", format("hello"));
console.log("format(42.5):", format(42.5));
console.log("format(true):", format(true));

console.log("\n=== Tuple Types Demo ===\n");

type CommandTuple = [command: string, ...args: string[], flags: string[]];

function parseCommand(
  ...parts: [string, ...string[]]
): { command: string; args: string[] } {
  const [command, ...args] = parts;
  return { command, args };
}

const parsed = parseCommand("git", "commit", "-m", "fix bug");
console.log("Parsed command:", parsed);
