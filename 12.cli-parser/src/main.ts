import { Command, command, createProgram } from './command.js';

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
