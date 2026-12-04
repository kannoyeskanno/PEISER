import { ClipboardList, Plus, X } from "lucide-react";
import CustomDropdown from "./CustomDropdown";
import {
  Field,
  inputClass,
  SectionHeading,
} from "./ActionFormPrimitives";

export default function TransactionSection({
  form,
  updateForm,
  transactionOptions,
  saving,
  showNewTransactionForm,
  setShowNewTransactionForm,
  newTransactionName,
  setNewTransactionName,
  handleAddTransaction,
  resetPlacementFields,
  setError,
}) {
  return (
    <section className="space-y-5">
      <SectionHeading
        icon={ClipboardList}
        title="Transaction Details"
        description="Choose the type of service or transaction for this client."
      />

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
        onChange={(option) => {
          updateForm("transaction", option.value);

          if (option.value !== "Placement Referral/Order") {
            resetPlacementFields();
          }

          setError("");
        }}
        emptyMessage="No transactions available."
        onAddAction={() => {
          setError("");
          setShowNewTransactionForm(true);
        }}
        addActionLabel="Add New Transaction"
      />

      {showNewTransactionForm && (
        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#172B49]">
                Add New Transaction
              </p>
              <p className="mt-1 text-[10px] text-slate-500">
                Enter the name of the transaction.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowNewTransactionForm(false);
                setNewTransactionName("");
              }}
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-slate-700"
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
              placeholder="Enter transaction name"
              className={inputClass}
              disabled={saving}
            />
          </Field>

          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setShowNewTransactionForm(false);
                setNewTransactionName("");
              }}
              className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-white"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleAddTransaction}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#294F85] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#203E6B] disabled:opacity-60"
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