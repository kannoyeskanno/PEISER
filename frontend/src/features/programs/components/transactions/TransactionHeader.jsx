import { ClipboardList, Plus, RefreshCw } from "lucide-react";

export default function TransactionHeader({ loading, onRefresh, onAdd }) {
  return (
    <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#dbeafe] bg-[#eff6ff] text-[#294F85]">
          <ClipboardList size={19} />
        </div>

        <div>
          <h2 className="text-sm font-bold text-slate-800">
            Transaction Management
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Manage the transaction types available in Client Actions.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          title="Refresh transactions"
          className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
        </button>

        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-2 rounded-lg bg-[#294F85] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#203E6B]"
        >
          <Plus size={15} />
          Add Transaction
        </button>
      </div>
    </div>
  );
}
