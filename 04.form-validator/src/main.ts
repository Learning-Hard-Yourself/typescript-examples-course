import type { UserForm } from './types.js';
import { Validator } from './validator.js';

const userValidator = new Validator<UserForm>();

userValidator
  .field('email', (val) =>
    typeof val === 'string' && val.includes('@') ? null : 'Invalid email')
  .field('age', (val) =>
    typeof val === 'number' && val >= 18 ? null : 'Must be 18+');

try {
  const rawInput = { email: 'bad-email', age: 10 };
  const safeUser = userValidator.validate(rawInput);
  console.log("Success:", safeUser);
} catch (e) {
  console.error("Validation failed:", (e as Error).message);
}
