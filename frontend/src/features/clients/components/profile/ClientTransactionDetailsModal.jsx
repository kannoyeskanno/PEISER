import {
  ClipboardList,
  X,
  BriefcaseBusiness,
  MessageSquareText,
  CalendarDays,
  CalendarCheck,
} from "lucide-react";

import formatDate from "../../utils/formatDate.js";

const PLACEMENT_TRANSACTION = "Placement Referral/Order";

function DetailItem({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {label}
      </p>

      <p className="break-words text-sm font-medium text-slate-700">
        {value || "—"}
      </p>
    </div>
  );
}

const getTransactions = (activity) => {
  if (Array.isArray(activity?.transactions)) {
    return activity.transactions.filter(
      (transaction) => typeof transaction === "string" && transaction.trim(),
    );
  }

  return activity?.transaction?.trim() ? [activity.transaction.trim()] : [];
};

export default function ClientTransactionDetailsModal({ activity, onClose }) {
  if (!activity) return null;

  const transactions = getTransactions(activity);

  const hasPlacement = transactions.includes(PLACEMENT_TRANSACTION);

  return (
    <div className="space-y-7 p-7">
      <section>
        <h4 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <ClipboardList size={16} />
          Selected Transactions ({transactions.length})
        </h4>

        {transactions.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {transactions.map((transaction, index) => (
              <span
                key={`${transaction}-${index}`}
                className="inline-flex max-w-full items-center rounded-lg border border-peso-200 bg-peso-50 px-3 py-2 text-xs font-semibold text-peso-700"
              >
                {transaction}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-400">No transactions recorded.</p>
        )}
      </section>

      <section className="border-t border-slate-100 pt-6">
        <h4 className="mb-5 text-xs font-bold uppercase tracking-wider text-slate-500">
          Program and Event Information
        </h4>

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          <DetailItem label="Program Short Title" value={activity.shortTitle} />

          <DetailItem label="Program Name" value={activity.programTitle} />

          <DetailItem label="Event" value={activity.eventName} />

         

          <DetailItem
            label="Transaction Date"
            value={formatDate(activity.transactionDate)}
          />
        </div>
      </section>

      {hasPlacement && (
        <section className="border-t border-slate-100 pt-6">
          <h4 className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <BriefcaseBusiness size={16} />
            Placement Details
          </h4>

          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            <DetailItem
              label="PESO Registration Status"
              value={activity.peisRegistrationStatus}
            />

            <DetailItem label="Employer Name" value={activity.employerName} />

            <DetailItem
              label="Employer Address"
              value={activity.employerAddress}
            />

            <DetailItem label="Position" value={activity.position} />

            <DetailItem
              label="Employment Type"
              value={activity.employmentType}
            />

            <DetailItem
              label="Employment Date"
              value={formatDate(activity.employmentDate)}
            />
          </div>
        </section>
      )}

      {/* Remarks */}
      <section className="border-t border-slate-100 pt-6">
        <h4 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          <MessageSquareText size={16} />
          Remarks
        </h4>

        <div className="min-h-24 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
            {activity.remarks || "No remarks provided."}
          </p>
        </div>
      </section>

      {/* Footer */}
      <div className="flex justify-end border-t border-slate-200 pt-5">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-lg bg-peso-600 px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-peso-700"
        >
          <X size={14} />
          Close
        </button>
      </div>
    </div>
  );
}
