import { Inbox } from "lucide-react";

export default function EmptyState({
  title = "No records found",
  description = "There are currently no records to display.",
  icon: Icon = Inbox,
  action = null,
}) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-peso-50 text-peso-600">
        <Icon size={28} strokeWidth={1.6} />
      </div>

      <h3 className="text-sm font-bold text-slate-700">{title}</h3>

      <p className="mt-2 max-w-sm text-xs leading-5 text-slate-400">
        {description}
      </p>

      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
