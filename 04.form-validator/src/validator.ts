import type { Rule } from './types.js';

export class Validator<T> {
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
