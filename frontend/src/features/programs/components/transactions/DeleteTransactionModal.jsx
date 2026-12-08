import { LoaderCircle, Trash2 } from "lucide-react";

export default function DeleteTransactionModal({
  transaction,
  deleting,
  onCancel,
  onConfirm,
}) {
  if (!transaction) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-600">
          <Trash2 size={18} />
        </div>

        <h3 className="mt-4 text-sm font-bold text-slate-800">
          Delete Transaction?
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          Are you sure you want to delete{" "}
          <span className="font-bold text-slate-700">{transaction.name}</span>?
          This will remove it from the transaction dropdown.
        </p>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={deleting}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
          >
            {deleting && <LoaderCircle size={14} className="animate-spin" />}
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
