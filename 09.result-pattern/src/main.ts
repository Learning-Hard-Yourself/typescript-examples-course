import { match } from './operators.js';
import { assertOk } from './assertions.js';
import { parseUser, formatError } from './parser.js';

const validJson = '{"id": 1, "name": "Alice", "email": "alice@example.com"}';
const invalidJson = '{"id": "not-a-number", "name": "Bob"}';
const malformedJson = 'not json at all';

console.log("=== Result Pattern Demo ===\n");

const result1 = parseUser(validJson);
console.log("Valid input:");
console.log(match(result1, {
  ok: (user) => `✅ Parsed user: ${user.name} (${user.email})`,
  fail: (err) => `❌ Error: ${formatError(err)}`,
}));

const result2 = parseUser(invalidJson);
console.log("\nInvalid type:");
console.log(match(result2, {
  ok: (user) => `✅ Parsed user: ${user.name}`,
  fail: (err) => `❌ Error: ${formatError(err)}`,
}));

const result3 = parseUser(malformedJson);
console.log("\nMalformed JSON:");
console.log(match(result3, {
  ok: (user) => `✅ Parsed user: ${user.name}`,
  fail: (err) => `❌ Error: ${formatError(err)}`,
}));

console.log("\n=== Using assertOk ===\n");

const goodResult = parseUser(validJson);
assertOk(goodResult);
console.log(`After assertOk, we can safely access: ${goodResult.value.name}`);
