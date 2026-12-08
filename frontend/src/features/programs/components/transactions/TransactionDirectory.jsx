import { useCallback, useEffect, useState } from "react";

import TransactionHeader from "./TransactionHeader";
import TransactionFeedback from "./TransactionFeedback";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";
import DeleteTransactionModal from "./DeleteTransactionModal";

const API_URL = import.meta.env.VITE_API_URL;

const INITIAL_FORM = {
  name: "",
};

export default function TransactionDirectory() {
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);

  // Fetch transactions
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

  // Form handlers
  const openAddForm = () => {
    setEditingTransaction(null);
    setForm(INITIAL_FORM);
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
    if (saving) return;

    setShowForm(false);
    setEditingTransaction(null);
    setForm(INITIAL_FORM);
  };

  // Create or update transaction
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

      setShowForm(false);
      setEditingTransaction(null);
      setForm(INITIAL_FORM);

      setSuccess(
        isEditing
          ? "Transaction updated successfully."
          : "Transaction added successfully.",
      );

      await fetchTransactions();
    } catch (err) {
      setError(err.message || "Unable to save transaction.");
    } finally {
      setSaving(false);
    }
  };

  // Delete transaction
  const handleDelete = async () => {
    if (!confirmDelete || deletingId) return;

    try {
      setDeletingId(confirmDelete._id);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/transactions/${confirmDelete._id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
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
      <TransactionHeader
        loading={loading}
        onRefresh={fetchTransactions}
        onAdd={openAddForm}
      />

      <div className="space-y-4 p-5">
        <TransactionFeedback error={error} success={success} />

        {showForm && (
          <TransactionForm
            form={form}
            setForm={setForm}
            editingTransaction={editingTransaction}
            saving={saving}
            onSubmit={handleSubmit}
            onClose={closeForm}
          />
        )}

        <TransactionList
          transactions={transactions}
          loading={loading}
          deletingId={deletingId}
          onEdit={openEditForm}
          onDelete={setConfirmDelete}
        />
      </div>

      <DeleteTransactionModal
        transaction={confirmDelete}
        deleting={Boolean(deletingId)}
        onCancel={() => {
          if (!deletingId) setConfirmDelete(null);
        }}
        onConfirm={handleDelete}
      />
    </section>
  );
}
