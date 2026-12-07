
import { useCallback, useEffect, useState } from "react";
import {
  ClipboardList,
  Plus,
  Pencil,
  Trash2,
  X,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

const initialForm = {
  name: "",
};

export default function TransactionDirectory() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [form, setForm] = useState(initialForm);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/transactions`, {
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load transactions.");
      }

      setTransactions(data.transactions || []);
    } catch (err) {
      setError(err.message || "Unable to load transactions.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const openAddForm = () => {
    setEditingTransaction(null);
    setForm(initialForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (transaction) => {
    setEditingTransaction(transaction);
    setForm({ name: transaction.name });
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingTransaction(null);
    setForm(initialForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const name = form.name.trim();

    if (!name) {
      setError("Please enter a transaction name.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const isEditing = Boolean(editingTransaction);

      const url = isEditing
        ? `${API_URL}/transactions/${editingTransaction._id}`
        : `${API_URL}/transactions`;

      const response = await fetch(url, {
        method: isEditing ? "PATCH" : "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save transaction.");
      }

      closeForm();
      setSuccess(
        isEditing
          ? "Transaction updated successfully."
          : "Transaction added successfully."
      );

      await fetchTransactions();
    } catch (err) {
      setError(err.message || "Unable to save transaction.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;

    try {
      setDeletingId(confirmDelete._id);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/transactions/${confirmDelete._id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete transaction.");
      }

      setConfirmDelete(null);
      setSuccess("Transaction deleted successfully.");

      await fetchTransactions();
    } catch (err) {
      setError(err.message || "Unable to delete transaction.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="overflow-hidden border border-slate-200 bg-white">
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
            onClick={fetchTransactions}
            disabled={loading}
            title="Refresh transactions"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin" : ""}
            />
          </button>

          <button
            type="button"
            onClick={openAddForm}
            className="inline-flex items-center gap-2 rounded-lg bg-[#294F85] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#203E6B]"
          >
            <Plus size={15} />
            Add Transaction
          </button>
        </div>
      </div>

      <div className="space-y-4 p-5">
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
            {success}
          </div>
        )}

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-blue-200 bg-blue-50/50 p-4"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-xs font-bold text-[#172B49]">
                  {editingTransaction
                    ? "Edit Transaction"
                    : "Add New Transaction"}
                </h3>
                <p className="mt-1 text-[11px] text-slate-500">
                  This transaction will be saved permanently in the database.
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-slate-700"
              >
                <X size={16} />
              </button>
            </div>

            <label className="mb-1.5 block text-[11px] font-semibold text-slate-600">
              Transaction Name
            </label>

            <input
              type="text"
              value={form.name}
              onChange={(event) =>
                setForm({ name: event.target.value })
              }
              placeholder="Enter transaction name"
              maxLength={150}
              autoFocus
              disabled={saving}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs uppercase outline-none transition focus:border-[#3B65A0] focus:ring-2 focus:ring-[#3B65A0]/10"
            />

            <div className="mt-3 flex justify-end gap-2">
              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                className="rounded-lg px-4 py-2 text-xs font-semibold text-slate-500 transition hover:bg-white"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-lg bg-[#294F85] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#203E6B] disabled:opacity-60"
              >
                {saving && (
                  <LoaderCircle size={14} className="animate-spin" />
                )}
                {editingTransaction ? "Save Changes" : "Add Transaction"}
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="flex min-h-32 items-center justify-center gap-2 text-xs text-slate-400">
            <LoaderCircle
              size={17}
              className="animate-spin text-[#3B65A0]"
            />
            Loading transactions...
          </div>
        ) : transactions.length === 0 ? (
          <div className="rounded-lg border border-dashed border-slate-200 px-4 py-10 text-center">
            <ClipboardList
              size={23}
              className="mx-auto text-slate-300"
            />
            <p className="mt-2 text-xs font-semibold text-slate-600">
              No custom transactions yet
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Add a transaction type to make it available in Client Actions.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg border border-slate-200">
            <div className="flex items-center justify-between bg-slate-50 px-4 py-3">
              <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                Custom Transactions
              </p>
              <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-[#294F85]">
                {transactions.length} total
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {transactions.map((transaction, index) => (
                <div
                  key={transaction._id}
                  className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-slate-50/70"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100 text-[10px] font-bold text-slate-500">
                      {index + 1}
                    </span>

                    <div className="min-w-0">
                      <p className="break-words text-xs font-semibold text-slate-700">
                        {transaction.name}
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-400">
                        Custom transaction
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEditForm(transaction)}
                      title="Edit transaction"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-[#294F85]"
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmDelete(transaction)}
                      title="Delete transaction"
                      disabled={deletingId === transaction._id}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-5 shadow-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50 text-red-600">
              <Trash2 size={18} />
            </div>

            <h3 className="mt-4 text-sm font-bold text-slate-800">
              Delete Transaction?
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              Are you sure you want to delete{" "}
              <span className="font-bold text-slate-700">
                {confirmDelete.name}
              </span>
              ? This will remove it from the transaction dropdown.
            </p>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                disabled={Boolean(deletingId)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={Boolean(deletingId)}
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deletingId && (
                  <LoaderCircle size={14} className="animate-spin" />
                )}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
