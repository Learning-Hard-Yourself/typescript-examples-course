type Rule = (value: unknown) => string | null;

class Validator<T> {
  private rules: Map<keyof T, Rule[]> = new Map();

  field(name: keyof T, rule: Rule) {
    const existing = this.rules.get(name) || [];
    this.rules.set(name, [...existing, rule]);
    return this;
  }

  validate(data: unknown): T {
    if (typeof data !== "object" || data === null) {
      throw new Error("Expected an object");
    }

    const errors: Record<string, string> = {};
    const record = data as Record<string, unknown>;

    this.rules.forEach((fieldRules, fieldName) => {
      const value = record[fieldName as string];

      for (const rule of fieldRules) {
        const error = rule(value);
        if (error) {
          errors[fieldName as string] = error;
          break;
        }
      }
    });

    if (Object.keys(errors).length > 0) {
      throw new Error(JSON.stringify(errors));
    }

    return data as T;
  }
}

interface UserForm {
  email: string;
  age: number;
}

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
