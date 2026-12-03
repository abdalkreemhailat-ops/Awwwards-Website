import { LuAlertCircle } from "react-icons/lu";
import { cn } from "../../lib/cn";

export default function NumberField({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  suffix,
  step = "1",
  required = false,
  placeholder,
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required ? <span className="ms-1 text-rose-500">*</span> : null}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type="number"
          min="0"
          step={step}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          inputMode="decimal"
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          className={cn("input tabular-nums", error && "input-error", suffix && "pe-14")}
        />
        {suffix ? (
          <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-xs font-medium text-ink-400">
            {suffix}
          </span>
        ) : null}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1 text-xs font-medium text-rose-600">
          <LuAlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
