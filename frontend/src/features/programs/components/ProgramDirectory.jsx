
import {
  Search,
  BriefcaseBusiness,
  Plus,
  LoaderCircle,
} from "lucide-react";

import EmptyState from "../../../components/common/EmptyState";
import ProgramCard from "./ProgramCard";

export default function ProgramDirectory({
  programs,
  filteredPrograms,
  loading,
  error,
  search,
  onSearchChange,
  onRetry,
  onAddProgram,
  expandedProgramId,
  onToggleProgram,
  onAddEvent,
  onEditEvent,
  onDeleteEvent,
  onDeleteProgram,
}) {
  return (
    <section className="overflow-hidden border border-slate-200 bg-white">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-sm font-bold text-slate-800">
            Program Directory
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            {programs.length}{" "}
            {programs.length === 1 ? "program" : "programs"} registered
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search programs..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-xs outline-none transition focus:border-[#3B65A0] focus:ring-2 focus:ring-[#3B65A0]/10"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex min-h-64 items-center justify-center gap-3 text-sm text-slate-500">
          <LoaderCircle size={19} className="animate-spin text-[#3B65A0]" />
          Loading programs...
        </div>
      ) : error ? (
        <div className="px-5 py-12 text-center">
          <p className="text-sm font-medium text-red-600">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-3 text-xs font-semibold text-[#294F85] hover:underline"
          >
            Try again
          </button>
        </div>
      ) : filteredPrograms.length === 0 ? (
        <EmptyState
          icon={BriefcaseBusiness}
          title={search ? "No matching programs" : "No PESO programs yet"}
          description={
            search
              ? "No programs match your search. Try another keyword."
              : "There are currently no programs registered. Add a program to start building your program directory."
          }
          action={
            !search ? (
              <button
                type="button"
                onClick={onAddProgram}
                className="inline-flex items-center gap-2 rounded-lg bg-[#294F85] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#203E6B]"
              >
                <Plus size={15} />
                Add First Program
              </button>
            ) : null
          }
        />
      ) : (
        <div className="divide-y divide-slate-100">
          {filteredPrograms.map((program) => (
            <ProgramCard
              key={program._id}
              program={program}
              expanded={expandedProgramId === program._id}
              onToggle={() => onToggleProgram(program._id)}
              onAddEvent={onAddEvent}
              onEditEvent={onEditEvent}
              onDeleteEvent={onDeleteEvent}
              onDeleteProgram={onDeleteProgram}
            />
          ))}
        </div>
      )}

      {!loading && !error && filteredPrograms.length > 0 && (
        <div className="border-t border-slate-200 px-5 py-3">
          <p className="text-[11px] text-slate-400">
            Showing {filteredPrograms.length} of {programs.length} programs
          </p>
        </div>
      )}
    </section>
  );
}
