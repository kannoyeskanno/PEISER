import { useEffect, useState } from "react";
import {
  CalendarDays,
  ClipboardList,
  Building2,
  CalendarCheck,
  ChevronRight,
  LoaderCircle,
  X,
} from "lucide-react";
import ClientTransactionDetailsModal from "./ClientTransactionDetailsModal";

const API_URL = import.meta.env.VITE_API_URL;

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

// Supports both new transactions[] and legacy transaction fields.
const getTransactions = (activity) => {
  if (Array.isArray(activity?.transactions)) {
    return activity.transactions.filter(
      (transaction) => typeof transaction === "string" && transaction.trim(),
    );
  }

  return activity?.transaction?.trim() ? [activity.transaction.trim()] : [];
};

export default function ClientTransactionHistory({ clientId, refreshKey = 0 }) {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedActivity, setSelectedActivity] = useState(null);

  useEffect(() => {
    let active = true;

    const fetchActivities = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/clients/${clientId}/activities`,
          { credentials: "include" },
        );

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(
            result.message || "Unable to load transaction history.",
          );
        }

        if (active) {
          setActivities(result.data || []);
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    if (clientId && API_URL) {
      fetchActivities();
    } else {
      setLoading(false);
      setError("API URL or client ID is missing.");
    }

    return () => {
      active = false;
    };
  }, [clientId, refreshKey]);

  return (
    <>
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-peso-50 text-peso-600">
              <ClipboardList size={19} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Transaction History
              </h3>
              <p className="mt-0.5 text-xs text-slate-400">
                Programs, services, and client transactions
              </p>
            </div>
          </div>

          <div className="rounded-full border border-peso-200 bg-peso-50 px-3 py-1">
            <span className="text-xs font-bold text-peso-700">
              {activities.length}{" "}
              {activities.length === 1 ? "Record" : "Records"}
            </span>
          </div>
        </div>

        {/* Transaction Cards */}
        <div className="p-5">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-10 text-sm text-slate-400">
              <LoaderCircle size={18} className="animate-spin" />
              Loading transaction history...
            </div>
          ) : error ? (
            <div className="rounded-lg border border-red-100 bg-red-50 px-4 py-5 text-center text-sm text-red-600">
              {error}
            </div>
          ) : activities.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 py-10 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                <ClipboardList size={22} />
              </div>

              <p className="text-sm font-semibold text-slate-600">
                No transactions recorded
              </p>

              <p className="mt-1 text-xs text-slate-400">
                Client transactions will appear here once recorded.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {activities.map((activity) => {
                const transactions = getTransactions(activity);

                return (
                  <button
                    key={activity._id}
                    type="button"
                    onClick={() => setSelectedActivity(activity)}
                    className="group min-w-0 rounded-xl border border-slate-200 bg-white p-4 text-left transition hover:border-peso-300 hover:bg-peso-50/40 hover:shadow-sm"
                  >
                    {/* Card Top */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-peso-50 text-peso-600 transition group-hover:bg-peso-100">
                          <Building2 size={16} />
                        </div>

                        <span className="truncate text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Program
                        </span>
                      </div>

                      <ChevronRight
                        size={16}
                        className="shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-peso-600"
                      />
                    </div>

                    {/* Program Title */}
                    <h4 className="mt-3 truncate text-sm font-bold text-peso-700">
                      {activity.shortTitle || "GENERAL"}
                    </h4>

                    <p className="mt-1 line-clamp-2 min-h-8 text-xs leading-relaxed text-slate-500">
                      {activity.programTitle || "General Transaction"}
                    </p>

                    {/* Selected Transactions */}
                    <div className="mt-3">
                      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Transactions ({transactions.length})
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {transactions.length > 0 ? (
                          transactions.map((transaction, index) => (
                            <span
                              key={`${transaction}-${index}`}
                              className="max-w-full rounded-md border border-peso-200 bg-peso-50 px-2 py-1 text-[10px] font-semibold text-peso-700"
                            >
                              <span className="block break-words">
                                {transaction}
                              </span>
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400">
                            No transaction specified
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Event */}
                    <div className="mt-3 flex min-w-0 items-center gap-2">
                      <CalendarDays
                        size={13}
                        className="shrink-0 text-slate-400"
                      />
                      <span className="truncate text-xs text-slate-500">
                        {activity.eventName || "No event specified"}
                      </span>
                    </div>

                    {/* Transaction Date */}
                    <div className="mt-2 flex items-center gap-2 border-t border-slate-100 pt-3">
                      <CalendarCheck
                        size={13}
                        className="shrink-0 text-peso-500"
                      />
                      <span className="text-[11px] font-medium text-slate-500">
                        {formatDate(activity.transactionDate)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Transaction Details Modal */}
      {selectedActivity && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]"
          onClick={() => setSelectedActivity(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-peso-50 text-peso-600">
                  <ClipboardList size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-peso-600">
                    Transaction Details
                  </p>

                  <h3 className="mt-1 break-words text-base font-bold text-peso-700">
                    {selectedActivity.shortTitle || "GENERAL"}
                  </h3>

                  <p className="mt-1 break-words text-xs text-slate-500">
                    {selectedActivity.programTitle || "General Transaction"}
                  </p>

                  {/* Transaction Count */}
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {getTransactions(selectedActivity).length}{" "}
                    {getTransactions(selectedActivity).length === 1
                      ? "Transaction"
                      : "Transactions"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedActivity(null)}
                className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close transaction details"
              >
                <X size={18} />
              </button>
            </div>

            <ClientTransactionDetailsModal
              activity={selectedActivity}
              onClose={() => setSelectedActivity(null)}
            />
          </div>
        </div>
      )}
    </>
  );
}
