import { FiAlertTriangle, FiCheckCircle } from "react-icons/fi";

export const inputClass =
  "w-full rounded-xl border border-line bg-page px-4 py-3 text-sm text-heading placeholder:text-paragraph/50 transition-colors focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10";

export const labelClass =
  "mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-paragraph";

export const hintClass = "mt-1.5 text-[11px] leading-5 text-paragraph/60";

export function FormMessage({ error, success }) {
  if (error) {
    return (
      <p
        role="alert"
        className="flex items-start gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm font-medium text-red-500"
      >
        <FiAlertTriangle className="mt-0.5 shrink-0" size={14} />
        {error}
      </p>
    );
  }

  if (success) {
    return (
      <p
        role="status"
        className="flex items-start gap-2 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm font-medium text-emerald-600 dark:text-emerald-400"
      >
        <FiCheckCircle className="mt-0.5 shrink-0" size={14} />
        {success}
      </p>
    );
  }

  return null;
}

export function SubmitButton({ pending, idle, busy, disabled, className = "" }) {
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-on-primary shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {pending && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {pending ? busy : idle}
    </button>
  );
}
