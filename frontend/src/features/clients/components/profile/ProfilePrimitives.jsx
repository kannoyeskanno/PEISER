import { displayValue, formatDate, formatRecordValue, getRecordLabel } from "./profileUtils";

export function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="mt-0.5 text-[#3B65A0]">
        <Icon size={19} strokeWidth={1.8} />
      </div>
      <div>
        <h2 className="text-sm font-bold tracking-wide text-slate-800">{title}</h2>
        {description && <p className="mt-1 text-xs text-slate-400">{description}</p>}
      </div>
    </div>
  );
}

export function ProfileSection({ icon, title, description, children }) {
  return (
    <section className="border-b border-slate-200 px-5 py-7 last:border-b-0 sm:px-8">
      <SectionHeading icon={icon} title={title} description={description} />
      {children}
    </section>
  );
}

export function DataGrid({ items, className = "" }) {
  const visibleItems = items.filter((item) => item.value !== undefined);

  return (
    <div className={`grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {visibleItems.map((item, index) => (
        <div key={`${item.label}-${index}`} className="min-w-0">
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {item.label}
          </p>
          <p className="break-words text-sm font-medium leading-relaxed text-slate-700">
            {displayValue(item.value)}
          </p>
        </div>
      ))}
    </div>
  );
}

export function TagList({ items }) {
  if (!items?.length) return <p className="text-sm text-slate-400">—</p>;

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
        >
          {displayValue(item)}
        </span>
      ))}
    </div>
  );
}

export function RecordTable({ items, emptyText = "No records available." }) {
  if (!Array.isArray(items) || items.length === 0) {
    return <p className="text-sm text-slate-400">{emptyText}</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] border-collapse text-left">
        <thead>
          <tr className="border-y border-slate-200 bg-slate-50">
            <th className="w-12 px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              #
            </th>
            <th className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Record Details
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => {
            const entries =
              typeof item === "object" && item !== null
                ? Object.entries(item).filter(([key]) => !["_id", "__v"].includes(key))
                : [["details", item]];

            return (
              <tr
                key={item?._id || index}
                className="border-b border-slate-100 align-top last:border-0"
              >
                <td className="px-4 py-4 text-xs font-semibold text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </td>
                <td className="px-4 py-4">
                  <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                    {entries.map(([key, value]) => (
                      <div key={key} className="min-w-0">
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {getRecordLabel(key)}
                        </p>
                        <p className="break-words text-sm text-slate-700">
                          {formatRecordValue(key, value)}
                        </p>
                      </div>
                    ))}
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
