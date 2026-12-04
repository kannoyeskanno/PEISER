import { useEffect, useState } from "react";
import { X, LoaderCircle } from "lucide-react";

export default function EventModal({
  open,
  onClose,
  onSave,
  saving,
  event,
  program,
}) {
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [remarks, setRemarks] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return;

    setEventName(event?.eventName || "");
    setEventDate(event?.eventDate ? String(event.eventDate).slice(0, 10) : "");
    setRemarks(event?.remarks || "");
    setError("");
  }, [open, event]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (e) => {
      if (e.key === "Escape" && !saving) onClose();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, saving, onClose]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!eventName.trim() || !eventDate) {
      setError("Event name and date are required.");
      return;
    }

    try {
      await onSave({
        eventName: eventName.trim(),
        eventDate,
        remarks: remarks.trim(),
      });

      onClose();
    } catch (err) {
      setError(err.message || "Unable to save event.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3B65A0]">
              Program Event Management
            </p>

            <h2 className="text-lg font-bold text-slate-800">
              {event ? "Edit Event" : "Add Program Event"}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              {program?.shortTitle || program?.title || "Program"} · Enter the
              details of this event.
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
              Event Name <span className="text-red-500">*</span>
            </label>

            <input
              autoFocus
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              placeholder="Enter event name"
              maxLength={150}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-[#3B65A0] focus:ring-2 focus:ring-[#3B65A0]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-700">
              Event Date <span className="text-red-500">*</span>
            </label>

            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-[#3B65A0] focus:ring-2 focus:ring-[#3B65A0]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-700">
              Remarks
            </label>

            <textarea
              rows={3}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Additional event details..."
              maxLength={1000}
              className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-3 text-sm outline-none transition focus:border-[#3B65A0] focus:ring-2 focus:ring-[#3B65A0]/10"
            />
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
              className="inline-flex items-center gap-2 rounded-lg bg-[#294F85] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#203E6B] disabled:opacity-60"
            >
              {saving && (
                <LoaderCircle size={14} className="animate-spin" />
              )}
              {saving
                ? "Saving..."
                : event
                  ? "Update Event"
                  : "Save Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}