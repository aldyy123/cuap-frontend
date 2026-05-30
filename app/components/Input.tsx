import { InputHTMLAttributes, forwardRef, useId } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", id, ...props }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium" style={{ color: "var(--color-text)" }}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`h-11 px-4 rounded-xl text-sm outline-none transition-all focus:ring-2 disabled:opacity-60 ${className}`}
          style={{
            backgroundColor: "var(--color-surface)",
            color: "var(--color-text)",
            border: error ? "1.5px solid var(--color-error)" : "1.5px solid var(--color-border)",
            // @ts-expect-error css custom property
            "--tw-ring-color": "var(--color-accent)",
          }}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
        {error && (
          <span id={`${inputId}-error`} className="text-xs" style={{ color: "var(--color-error)" }} role="alert">
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
