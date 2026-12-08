import {
  ClipboardList,
  LoaderCircle,
  Pencil,
  Trash2,
  LockKeyhole,
} from "lucide-react";

import { DEFAULT_TRANSACTIONS } from "../../../clients/components/actions/clientActionConstants";

export default function TransactionList({
  transactions = [],
  loading,
  deletingId,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="flex min-h-32 items-center justify-center gap-2 text-xs text-slate-400">
        <LoaderCircle size={17} className="animate-spin text-[#3B65A0]" />
        Loading transactions...
      </div>
    );
  }

  const defaultTransactions = DEFAULT_TRANSACTIONS.map((name) => ({
    name,
    type: "default",
  }));

  const customTransactions = transactions.map((transaction) => ({
    ...transaction,
    type: "custom",
  }));

  const renderTransaction = (transaction, index) => {
    const isDefault = transaction.type === "default";

    return (
      <div
        key={isDefault ? `default-${transaction.name}` : transaction._id}
        className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-slate-50/70"
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[10px] font-bold ${
              isDefault
                ? "bg-blue-50 text-[#294F85]"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            {index + 1}
          </span>

          <div className="min-w-0">
            <p className="break-words text-xs font-semibold text-slate-700">
              {transaction.name}
            </p>

            <p className="mt-0.5 text-[10px] text-slate-400">
              {isDefault ? "System transaction" : "Custom transaction"}
            </p>
          </div>
        </div>

        {isDefault ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-[#294F85]">
            <LockKeyhole size={11} />
            Permanent
          </span>
        ) : (
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => onEdit(transaction)}
              title="Edit transaction"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-[#294F85]"
            >
              <Pencil size={15} />
            </button>

            <button
              type="button"
              onClick={() => onDelete(transaction)}
              title="Delete transaction"
              disabled={deletingId === transaction._id}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
            >
              <Trash2 size={15} />
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      {/* Permanent Default Transactions */}
      <div className="overflow-hidden rounded-lg border border-slate-200">
        <div className="flex items-center justify-between bg-slate-50 px-4 py-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Default Transactions
            </p>
            <p className="mt-0.5 text-[10px] text-slate-400">
              Built-in transaction types
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-[#294F85]">
            {defaultTransactions.length} permanent
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {defaultTransactions.map((transaction, index) =>
            renderTransaction(transaction, index),
          )}
        </div>
      </div>

      {/* Custom Transactions */}
      <div className="overflow-hidden rounded-lg border border-slate-200">
        <div className="flex items-center justify-between bg-slate-50 px-4 py-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Custom Transactions
            </p>
            <p className="mt-0.5 text-[10px] text-slate-400">
              User-created transaction types
            </p>
          </div>

          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">
            {customTransactions.length} total
          </span>
        </div>

        {customTransactions.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <ClipboardList size={22} className="mx-auto text-slate-300" />
            <p className="mt-2 text-xs font-semibold text-slate-600">
              No custom transactions yet
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Add a transaction type to make it available in Client Actions.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {customTransactions.map((transaction, index) =>
              renderTransaction(
                transaction,
                defaultTransactions.length + index,
              ),
            )}
          </div>
        )}
      </div>
    </div>
  );
}
