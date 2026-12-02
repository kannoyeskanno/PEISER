const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-peso-500 focus:ring-2 focus:ring-peso-100";

const labelClass = "mb-1.5 block text-xs font-semibold text-slate-600";

export function FormField({
  label,
  required = false,
  children,
  className = "",
}) {
  return (
    <div className={className}>
      <label className={labelClass}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

export function TextInput({
  label,
  required = false,
  className = "",
  onChange,
  ...props
}) {
  return (
    <FormField label={label} required={required} className={className}>
      <input
        {...props}
        required={required}
        className={`${inputClass} uppercase`}
        onChange={(e) => {
          e.target.value = e.target.value.toUpperCase();
          onChange?.(e);
        }}
      />
    </FormField>
  );
}

export function SelectInput({
  label,
  options = [],
  required = false,
  placeholder = "Select an option",
  className = "",
  ...props
}) {
  return (
    <FormField label={label} required={required} className={className}>
      <select {...props} required={required} className={inputClass}>
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FormField>
  );
}

export function RadioGroup({
  label,
  options = [],
  value,
  onChange,
  name,
  required = false,
}) {
  return (
    <FormField label={label} required={required}>
      <div className="flex min-h-[42px] flex-wrap items-center gap-5">
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 text-sm text-slate-600"
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={(e) => onChange(e.target.value)}
              required={required}
              className="h-4 w-4 accent-peso-700"
            />
            {option}
          </label>
        ))}
      </div>
    </FormField>
  );
}

export function CheckboxGroup({
  label,
  options,
  selected = [],
  onChange,
  columns = 2,
}) {
  return (
    <FormField label={label}>
      <div
        className={`grid gap-3 ${
          columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
        }`}
      >
        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center gap-2 text-sm text-slate-600"
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => onChange(option)}
              className="h-4 w-4 rounded accent-peso-700"
            />
            {option}
          </label>
        ))}
      </div>
    </FormField>
  );
}

export function SectionHeading({ title, description }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-bold text-slate-800">{title}</h3>
      {description && (
        <p className="mt-1 text-xs text-slate-400">{description}</p>
      )}
    </div>
  );
}

export function FormSection({ title, children }) {
  return (
    <section className="space-y-4">
      <h4 className="border-b border-slate-100 pb-2 text-xs font-bold uppercase tracking-wider text-peso-700">
        {title}
      </h4>
      {children}
    </section>
  );
}

export { inputClass };
