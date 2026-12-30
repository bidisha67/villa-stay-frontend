import { registerDecorator, type ValidationArguments } from "class-validator";

// Custom rule: this field must have the same value as another field.
export function SameAs(otherField: string, message: string) {
  return function (target: object, propertyName: string) {
    registerDecorator({
      name: "sameAs",
      target: target.constructor,
      propertyName,
      options: { message },
      validator: {
        validate(value: unknown, args?: ValidationArguments) {
          const form = args?.object as Record<string, unknown>;
          return value === form[otherField];
        },
      },
    });
  };
}