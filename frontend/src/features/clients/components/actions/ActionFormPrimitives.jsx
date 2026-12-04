import { Asterisk } from "lucide-react";

export const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-peso-500 focus:ring-2 focus:ring-peso-100 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500";

export function formatDate(date) {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function SectionHeading({ title, description, icon: Icon }) {
  return (
    <div className="flex items-start gap-3 border-b border-gray-100 pb-3">
      {Icon && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-peso-600">
          <Icon size={18} />
        </div>
      )}

      <div>
        <h3 className="text-sm font-bold text-gray-800">{title}</h3>

        {description && (
          <p className="mt-0.5 text-xs text-gray-500">{description}</p>
        )}
      </div>
    </div>
  );
}

export function Field({
  label,
  required = false,
  hint,
  children,
  className = "",
}) {
  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label && (
        <label className="flex items-center gap-1 text-xs font-semibold text-gray-700">
          {label}

          {required && (
            <Asterisk size={11} className="text-red-500" strokeWidth={3} />
          )}
        </label>
      )}

      {children}

      {hint && <p className="text-[11px] text-gray-400">{hint}</p>}
    </div>
  );
}
