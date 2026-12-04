import { useEffect, useState } from "react";
import { BriefcaseBusiness, X, LoaderCircle } from "lucide-react";

export default function ProgramModal({
  open,
  onClose,
  onSave,
  saving,
}) {
  const [title, setTitle] = useState("");
  const [shortTitle, setShortTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    setTitle("");
    setShortTitle("");
    setError("");
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape" && !saving) onClose();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, saving, onClose]);

  if (!open) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!title.trim() || !shortTitle.trim()) {
      setError("Both program fields are required.");
      return;
    }

    try {
      await onSave({
        title: title.trim(),
        shortTitle: shortTitle.trim(),
      });

      onClose();
    } catch (err) {
      setError(err.message || "Unable to save program.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3B65A0]">
              <BriefcaseBusiness size={14} />
              Program Management
            </div>

            <h2 className="text-lg font-bold text-slate-800">
              Add PESO Program
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Enter the program name and its shortened title.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-700">
              Program Title <span className="text-red-500">*</span>
            </label>

            <input
              autoFocus
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter full program title"
              maxLength={150}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#3B65A0] focus:ring-2 focus:ring-[#3B65A0]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-700">
              Shortened Title <span className="text-red-500">*</span>
            </label>

            <input
              value={shortTitle}
              onChange={(event) => setShortTitle(event.target.value)}
              placeholder="e.g. GIP, TUPAD, SPES"
              maxLength={30}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm uppercase text-slate-800 outline-none transition placeholder:normal-case placeholder:text-slate-400 focus:border-[#3B65A0] focus:ring-2 focus:ring-[#3B65A0]/10"
            />

            <p className="mt-1.5 text-[11px] text-slate-400">
              Use the commonly recognized acronym or abbreviation.
            </p>
          </div>

          {error && (
            <p className="rounded-lg border border-red-100 bg-red-50 px-3 py-2.5 text-xs text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#294F85] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#203E6B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving && (
                <LoaderCircle size={14} className="animate-spin" />
              )}
              {saving ? "Saving..." : "Save Program"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}