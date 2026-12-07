
import { useEffect } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  LoaderCircle,
  Trash2,
} from "lucide-react";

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
  showCancel = true,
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

  const themes = {
    danger: {
      icon: "bg-red-50 text-red-600",
      button: "bg-red-600 hover:bg-red-700 focus-visible:ring-red-200",
      Icon: Trash2,
    },
    warning: {
      icon: "bg-amber-50 text-amber-600",
      button: "bg-amber-600 hover:bg-amber-700 focus-visible:ring-amber-200",
      Icon: AlertTriangle,
    },
    success: {
      icon: "bg-emerald-50 text-emerald-600",
      button: "bg-emerald-600 hover:bg-emerald-700 focus-visible:ring-emerald-200",
      Icon: CheckCircle2,
    },
    info: {
      icon: "bg-blue-50 text-[#294F85]",
      button: "bg-[#294F85] hover:bg-[#203E6B] focus-visible:ring-blue-200",
      Icon: Info,
    },
  };

  const theme = themes[variant] || themes.danger;
  const Icon = theme.Icon;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-[2px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onClose?.();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-modal-title"
        aria-describedby="confirm-modal-message"
        className="relative w-full max-w-[460px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
        >
          <X size={17} />
        </button>

        <div className="px-6 pb-6 pt-8 sm:px-8">

          <div className="flex justify-center">
            <div className={`flex h-14 w-14 items-center justify-center rounded-full ${theme.icon}`}>
              <Icon size={26} strokeWidth={1.8} />
            </div>
          </div>

          <div className="mt-4 text-center">
            <h2
              id="confirm-modal-title"
              className="text-base font-bold text-slate-800"
            >
              {title}
            </h2>

            <p
              id="confirm-modal-message"
              className="mx-auto mt-2 max-w-[360px] text-[12px] leading-5 text-slate-500"
            >
              {message}
            </p>
          </div>

          {/* Selected Item */}
          {itemName && (
            <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Selected Item
              </p>
              <p className="mt-1 break-words text-sm font-semibold text-slate-700">
                {itemName}
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:px-8">
          {showCancel && (
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
            >
              {cancelText}
            </button>
          )}

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`inline-flex h-10 min-w-[110px] items-center justify-center gap-2 rounded-lg px-5 text-xs font-semibold text-white shadow-sm transition focus-visible:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-60 ${theme.button}`}
          >
            {loading && (
              <LoaderCircle size={14} className="animate-spin" />
            )}
            {loading ? "Please wait..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
