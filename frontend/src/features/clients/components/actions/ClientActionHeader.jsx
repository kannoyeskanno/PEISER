import { CalendarDays, ClipboardList, UserRound, X } from "lucide-react";
import { formatDate } from "./ActionFormPrimitives";
export default function ClientActionHeader({ client, onClose, disabled }) {
  const fullName = [
    client?.firstName,
    client?.middleName,
    client?.lastName,
    client?.suffix,
  ]
    .filter(Boolean)
    .join(" ");

  const initials = `${client?.firstName?.[0] || ""}${
    client?.lastName?.[0] || ""
  }`.toUpperCase();

  return (
    <>
      <div className="flex shrink-0 items-center justify-between rounded-t-2xl border-b border-slate-100 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#294F85]">
            <ClipboardList size={19} />
          </div>

          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#3B65A0]">
              Client Management
            </p>
            <h2
              id="client-actions-title"
              className="mt-0.5 text-base font-bold tracking-tight text-[#172B49]"
            >
              PESO Program Registration
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          disabled={disabled}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          aria-label="Close modal"
        >
          <X size={19} />
        </button>
      </div>

      <div className="shrink-0 bg-[#172B49] px-6 py-5 text-white sm:px-9 sm:py-6">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-sm font-bold">
            {initials || <UserRound size={20} />}
          </div>

          <div className="min-w-0 flex-1">
            <p className="break-words text-base font-bold tracking-tight">
              {fullName || "Unnamed Client"}
            </p>

            <p className="mt-1 text-[11px] font-medium text-blue-200">
              {client?.clientCode || "No client code assigned"}
            </p>

            <div className="mt-2 flex items-center gap-1.5 text-[10px] text-blue-100/70">
              <CalendarDays size={12} />
              <span>Date Registered:</span>
              <span className="font-semibold text-blue-100">
                {formatDate(client?.createdAt)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
