import { ClipboardList, Plus, X, Check } from "lucide-react";

import { Field, SectionHeading } from "./ActionFormPrimitives";

export default function TransactionSection({
  form,
  updateForm,
  transactionOptions = [],
  saving,
  showNewTransactionForm,
  setShowNewTransactionForm,
  newTransactionName,
  setNewTransactionName,
  handleAddTransaction,
  setError,
}) {
  const selectedTransactions = Array.isArray(form.transactions)
    ? form.transactions
    : form.transaction
      ? [form.transaction]
      : [];

  const closeNewTransactionForm = () => {
    setShowNewTransactionForm(false);
    setNewTransactionName("");
    setError("");
  };

  const handleTransactionToggle = (transactionName) => {
    if (saving || !transactionName) return;

    const isSelected = selectedTransactions.includes(transactionName);

    const updatedTransactions = isSelected
      ? selectedTransactions.filter(
          (transaction) => transaction !== transactionName,
        )
      : [...selectedTransactions, transactionName];

    updateForm("transactions", updatedTransactions);
    setError("");
  };

  return (
    <section className="space-y-5">
      <SectionHeading
        icon={ClipboardList}
        title="Transaction Details"
        description="Select one or more services or transactions provided to this client."
      />

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <label className="text-xs font-semibold text-slate-700">
            Select Transactions
            <span className="ml-1 text-red-500">*</span>
          </label>

          <span className="rounded-full bg-peso-50 px-2.5 py-1 text-[10px] font-bold text-peso-700">
            {selectedTransactions.length} selected
          </span>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200">
          {transactionOptions.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <ClipboardList size={22} className="mx-auto text-slate-300" />
              <p className="mt-2 text-xs font-semibold text-slate-600">
                No transactions available
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Add a transaction type to make it available here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {transactionOptions.map((option) => {
                const transactionName =
                  typeof option === "string"
                    ? option
                    : option.value || option.label;

                if (!transactionName) return null;

                const isSelected =
                  selectedTransactions.includes(transactionName);

                return (
                  <label
                    key={transactionName}
                    className={`flex cursor-pointer items-center gap-3 px-4 py-3 transition ${
                      isSelected
                        ? "bg-peso-50/70"
                        : "bg-white hover:bg-slate-50"
                    } ${saving ? "cursor-not-allowed opacity-60" : ""}`}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      disabled={saving}
                      onChange={() => handleTransactionToggle(transactionName)}
                      className="h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 accent-peso-600 focus:ring-peso-500"
                    />

                    <span className="min-w-0 flex-1 text-xs font-medium text-slate-700">
                      {transactionName}
                    </span>

                    {isSelected && (
                      <Check size={15} className="shrink-0 text-peso-600" />
                    )}
                  </label>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <p className="text-[10px] text-slate-400">
            {transactionOptions.length} transaction types available
          </p>

          <p className="text-[10px] text-slate-400">
            You can select multiple transactions.
          </p>
        </div>
      </div>

      {selectedTransactions.length > 0 && (
        <div className="rounded-lg border border-peso-200 bg-peso-50/50 p-3">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-wide text-peso-700">
            Selected Transactions
          </p>

          <div className="flex flex-wrap gap-2">
            {selectedTransactions.map((transaction) => (
              <span
                key={transaction}
                className="inline-flex items-center gap-1.5 rounded-md border border-peso-200 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-peso-700"
              >
                {transaction}

                {!saving && (
                  <button
                    type="button"
                    onClick={() => handleTransactionToggle(transaction)}
                    className="rounded-full p-0.5 text-peso-400 transition hover:bg-red-50 hover:text-red-600"
                    title={`Remove ${transaction}`}
                  >
                    <X size={12} />
                  </button>
                )}
              </span>
            ))}
          </div>
        </div>
      )}

      <div>
        {!showNewTransactionForm && (
          <button
            type="button"
            onClick={() => {
              setError("");
              setShowNewTransactionForm(true);
            }}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg border border-dashed border-peso-300 px-3 py-2 text-xs font-semibold text-peso-700 transition hover:border-peso-500 hover:bg-peso-50 disabled:opacity-50"
          >
            <Plus size={14} />
            Add New Transaction
          </button>
        )}

        {showNewTransactionForm && (
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#172B49]">
                  Add New Transaction
                </p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Enter the name of the transaction you want to add.
                </p>
              </div>

              <button
                type="button"
                onClick={closeNewTransactionForm}
                disabled={saving}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-slate-700 disabled:opacity-50"
                aria-label="Close new transaction form"
              >
                <X size={16} />
              </button>
            </div>

            <Field label="Transaction Name" required>
              <input
                type="text"
                value={newTransactionName}
                onChange={(event) => setNewTransactionName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleAddTransaction();
                  }
                }}
                placeholder="Enter transaction name"
                className="w-full"
                disabled={saving}
                autoFocus
                maxLength={150}
              />
            </Field>

            <div className="mt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={closeNewTransactionForm}
                disabled={saving}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-white disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleAddTransaction}
                disabled={saving || !newTransactionName.trim()}
                className="inline-flex items-center gap-2 rounded-lg bg-[#294F85] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#203E6B] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Plus size={13} />
                Add Transaction
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
