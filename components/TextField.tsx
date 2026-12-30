import type { UseFormRegisterReturn } from "react-hook-form";

type TextFieldProps = {
  label: string;
  type?: string;
  autoComplete?: string;
  error?: string;
  field: UseFormRegisterReturn;
};

export function TextField({ label, type = "text", autoComplete, error, field }: TextFieldProps) {
  const errorId = `${field.name}-error`;

  return (
    <div>
      <label htmlFor={field.name} className="mb-1 block font-medium">
        {label}
      </label>
      <input
        {...field}
        id={field.name}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`h-12 w-full rounded-lg border bg-white px-4 outline-none focus:ring-2 focus:ring-pool-light ${
          error ? "border-error" : "border-soft"
        }`}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-sm font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}