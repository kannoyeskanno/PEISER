import { LoaderCircle, X } from "lucide-react";

export default function TransactionForm({
  form,
  setForm,
  editingTransaction,
  saving,
  onSubmit,
  onClose,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-blue-200 bg-blue-50/50 p-4"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-xs font-bold text-[#172B49]">
            {editingTransaction ? "Edit Transaction" : "Add New Transaction"}
          </h3>
          <p className="mt-1 text-[11px] text-slate-500">
            This transaction will be saved permanently in the database.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={saving}
          className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-slate-700 disabled:opacity-50"
        >
          <X size={16} />
        </button>
      </div>

      <label
        htmlFor="transactionName"
        className="mb-1.5 block text-[11px] font-semibold text-slate-600"
      >
        Transaction Name
      </label>

      <input
        id="transactionName"
        type="text"
        value={form.name}
        onChange={(event) => setForm({ name: event.target.value })}
        placeholder="Enter transaction name"
        maxLength={150}
        autoFocus
        disabled={saving}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs uppercase outline-none transition focus:border-[#3B65A0] focus:ring-2 focus:ring-[#3B65A0]/10"
      />

      <div className="mt-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          disabled={saving}
          className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-500 transition hover:bg-white disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-[#294F85] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#203E6B] disabled:opacity-60"
        >
          {saving && <LoaderCircle size={14} className="animate-spin" />}
          {editingTransaction ? "Save Changes" : "Add Transaction"}
        </button>
      </div>
    </form>
  );
}
