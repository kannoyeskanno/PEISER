import { Eye, Pencil, Trash2 } from "lucide-react";

function StatusBadge({ status }) {
  const styles = {
    Employed: "bg-emerald-50 text-emerald-700",
    Unemployed: "bg-amber-50 text-amber-700",
    Underemployed: "bg-blue-50 text-blue-700",
    "Not in Labor Force": "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        styles[status] || styles["Not in Labor Force"]
      }`}
    >
      {status}
    </span>
  );
}

export default function ClientTable({ clients, onView, onEdit, onDelete }) {
  if (!clients.length) {
    return (
      <div className="px-5 py-16 text-center">
        <p className="text-sm font-semibold text-slate-600">
          No client records found
        </p>
        <p className="mt-1 text-xs text-slate-400">
          Try changing your search or filter criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[850px] text-left">
        <thead className="border-y border-slate-100 bg-slate-50">
          <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <th className="px-5 py-3.5">Client Information</th>
            <th className="px-5 py-3.5">Client Code</th>
            <th className="px-5 py-3.5">Barangay</th>
            <th className="px-5 py-3.5">Education</th>
            <th className="px-5 py-3.5">Employment Status</th>
            <th className="px-5 py-3.5 text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {clients.map((client) => {
            const fullName = [
              client.firstName,
              client.middleName,
              client.lastName,
              client.suffix,
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <tr
                key={client.id}
                className="transition-colors hover:bg-slate-50/80"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-peso-50 text-xs font-bold text-peso-700">
                      {client.firstName.charAt(0)}
                      {client.lastName.charAt(0)}
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-700">
                        {fullName}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-400">
                        {client.sex} · {client.contactNumber}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-4 text-xs font-medium text-slate-500">
                  {client.clientCode}
                </td>

                <td className="px-5 py-4 text-xs text-slate-600">
                  {client.barangay}
                </td>

                <td className="px-5 py-4 text-xs text-slate-600">
                  {client.education}
                </td>

                <td className="px-5 py-4">
                  <StatusBadge status={client.employmentStatus} />
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onView(client)}
                      title="View client"
                      className="rounded-md p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-700"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      onClick={() => onEdit(client)}
                      title="Edit client"
                      className="rounded-md p-2 text-slate-400 hover:bg-amber-50 hover:text-amber-700"
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      onClick={() => onDelete(client)}
                      title="Delete client"
                      className="rounded-md p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
