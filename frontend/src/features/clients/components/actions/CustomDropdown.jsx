import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, LoaderCircle, Plus } from "lucide-react";

export default function CustomDropdown({
  label,
  placeholder,
  value,
  options = [],
  onChange,
  disabled = false,
  loading = false,
  renderOption,
  renderValue,
  emptyMessage = "No options available.",
  required = false,
  onAddAction,
  addActionLabel = "Add new",
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event) => {
      if (!dropdownRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  return (
    <div ref={dropdownRef} className="relative">
      <label className="mb-2 block text-xs font-semibold text-slate-600">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        disabled={disabled || loading}
        aria-expanded={open}
        className={`flex min-h-[48px] w-full items-center justify-between rounded-lg border bg-white px-3 py-2.5 text-left outline-none transition focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 ${
          open
            ? "border-[#3B65A0] ring-2 ring-blue-100"
            : "border-slate-200 hover:border-slate-300"
        }`}
      >
        <div className="min-w-0 flex-1">
          {value ? (
            renderValue ? (
              renderValue(value)
            ) : (
              <span className="text-sm font-medium text-slate-700">
                {value.label}
              </span>
            )
          ) : (
            <span className="text-sm text-slate-400">
              {loading ? "Loading..." : placeholder}
            </span>
          )}
        </div>

        {loading ? (
          <LoaderCircle
            size={16}
            className="ml-3 shrink-0 animate-spin text-slate-400"
          />
        ) : (
          <ChevronDown
            size={16}
            className={`ml-3 shrink-0 text-slate-400 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        )}
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-[120] mt-1 max-h-72 overflow-y-auto rounded-lg border border-slate-200 bg-white shadow-xl">
          {options.length > 0 ? (
            options.map((option) => {
              const selected = value?.value === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 border-b border-slate-100 px-3 py-3 text-left transition last:border-0 hover:bg-blue-50 ${
                    selected ? "bg-blue-50" : "bg-white"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    {renderOption ? (
                      renderOption(option)
                    ) : (
                      <span className="text-sm text-slate-700">
                        {option.label}
                      </span>
                    )}
                  </div>

                  {selected && (
                    <Check size={16} className="shrink-0 text-[#294F85]" />
                  )}
                </button>
              );
            })
          ) : (
            <p className="px-4 py-5 text-center text-xs text-slate-400">
              {emptyMessage}
            </p>
          )}

          {onAddAction && (
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onAddAction();
              }}
              disabled={disabled}
              className="flex w-full items-center gap-2 border-t border-slate-200 bg-blue-50/70 px-3 py-3 text-left text-xs font-bold text-[#294F85] transition hover:bg-blue-100 disabled:opacity-50"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#294F85] text-white">
                <Plus size={12} />
              </span>
              {addActionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}