import type { OptionsSchema, ParsedArgs } from './types.js';

export function parseArgv(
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
