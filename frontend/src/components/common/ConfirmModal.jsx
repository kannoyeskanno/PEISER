import { useEffect } from "react";
import { AlertTriangle, X, LoaderCircle, Trash2 } from "lucide-react";

export default function ConfirmModal({
  open,
  title = "Confirm Action",
  message = "Are you sure you want to continue?",
  itemName = "",
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onClose,
  loading = false,
  variant = "danger",
}) {
  useEffect(() => {
    if (!open || loading) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, loading, onClose]);

  if (!open) return null;

  const isDanger = variant === "danger";

  const theme = isDanger
    ? {
        icon: "bg-red-50 text-red-600 ring-red-100",
        button: "bg-red-600 hover:bg-red-700 shadow-red-600/15",
        heading: "text-red-700",
        label: "text-red-500",
      }
    : {
        icon: "bg-[#eff6ff] text-[#294F85] ring-[#dbeafe]",
        button: "bg-[#294F85] hover:bg-[#203E6B] shadow-[#294F85]/15",
        heading: "text-[#203E6B]",
        label: "text-[#3B65A0]",
      };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[3px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onClose?.();
        }
      }}
    >
      <div className="w-full max-w-[420px] overflow-hidden rounded-2xl border border-white/70 bg-white shadow-[0_24px_80px_-20px_rgba(15,23,42,0.35)] animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="relative px-6 pt-6 pb-5">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X size={17} />
          </button>

          <div className="flex items-start gap-4 pr-7">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ${theme.icon}`}
            >
              {isDanger ? (
                <AlertTriangle size={21} strokeWidth={1.8} />
              ) : (
                <Trash2 size={21} strokeWidth={1.8} />
              )}
            </div>

            <div className="min-w-0 pt-0.5">
              <h2 className="text-[15px] font-bold tracking-tight text-slate-800">
                {title}
              </h2>

              <p className="mt-1.5 text-[12px] leading-relaxed text-slate-500">
                {message}
              </p>
            </div>
          </div>
        </div>

        {/* Selected item */}
        {itemName && (
          <div className="mx-6 mb-5 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3">
            <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
              Selected Item
            </p>

            <p className="mt-1.5 break-words text-[13px] font-semibold text-slate-700">
              {itemName}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 bg-slate-50/60 px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[11px] font-semibold text-slate-600 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-[11px] font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 ${theme.button}`}
          >
            {loading && <LoaderCircle size={14} className="animate-spin" />}

            {loading ? "Please wait..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
