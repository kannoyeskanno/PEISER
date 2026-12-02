import { Search, Filter, RotateCcw } from "lucide-react";

export default function ClientFilters({
  search,
  setSearch,
  barangay,
  setBarangay,
  employmentStatus,
  setEmploymentStatus,
  onReset,
}) {
  const selectClass =
    "h-10 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 outline-none focus:border-peso-500";

  return (
    <div className="flex flex-col gap-3 p-5 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, client code, or contact number..."
          className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-xs outline-none transition focus:border-peso-500"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={barangay}
          onChange={(e) => setBarangay(e.target.value)}
          className={selectClass}
        >
          <option value="">All Barangays</option>
          <option value="Vinzons">Vinzons</option>
          <option value="Calangcawan">Calangcawan</option>
          <option value="Sula">Sula</option>
          <option value="Pinagtigasan">Pinagtigasan</option>
          <option value="Mangcayo">Mangcayo</option>
        </select>

        <select
          value={employmentStatus}
          onChange={(e) => setEmploymentStatus(e.target.value)}
          className={selectClass}
        >
          <option value="">All Employment Status</option>
          <option value="Employed">Employed</option>
          <option value="Unemployed">Unemployed</option>
          <option value="Underemployed">Underemployed</option>
          <option value="Not in Labor Force">Not in Labor Force</option>
        </select>

        <button
          onClick={onReset}
          title="Reset filters"
          className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-500 hover:bg-slate-50"
        >
          <RotateCcw size={14} />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>
    </div>
  );
}
