import { ClipboardList, Plus, X } from "lucide-react";

import CustomDropdown from "./CustomDropdown";
import { Field, inputClass, SectionHeading } from "./ActionFormPrimitives";

const PLACEMENT_TRANSACTION = "Placement Referral/Order";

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
  resetPlacementFields,
  setError,
}) {
  const closeNewTransactionForm = () => {
    setShowNewTransactionForm(false);
    setNewTransactionName("");
    setError("");
  };

  const handleTransactionChange = (option) => {
    if (!option) return;

    updateForm("transaction", option.value);

    if (option.value !== PLACEMENT_TRANSACTION) {
      resetPlacementFields();
    }

    setError("");
  };

  return (
    <section className="space-y-5">
      <SectionHeading
        icon={ClipboardList}
        title="Transaction Details"
        description="Choose the type of service or transaction for this client."
      />

      <div className="space-y-2">
        <CustomDropdown
          label="Transaction"
          placeholder="Select transaction"
          required
          disabled={saving}
          options={transactionOptions}
          value={
            form.transaction
              ? {
                  value: form.transaction,
                  label: form.transaction,
                }
              : null
          }
          onChange={handleTransactionChange}
          emptyMessage="No transactions available."
          onAddAction={() => {
            setError("");
            setShowNewTransactionForm(true);
          }}
          addActionLabel="Add New Transaction"
        />

        <div className="flex items-center justify-between px-1">
          <p className="text-[10px] text-slate-400">
            {transactionOptions.length} transaction
            {transactionOptions.length !== 1 ? "s" : ""} available
          </p>

          <p className="text-[10px] text-slate-400">
            Includes default and custom transactions
          </p>
        </div>
      </div>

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
              className={inputClass}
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
    </section>
  );
}
