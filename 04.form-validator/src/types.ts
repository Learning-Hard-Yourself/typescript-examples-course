export type Rule = (value: unknown) => string | null;

export interface UserForm {
  email: string;
  age: number;
}
