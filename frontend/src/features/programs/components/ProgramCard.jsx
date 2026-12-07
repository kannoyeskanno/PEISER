
import {
  BriefcaseBusiness,
  CalendarDays,
  Plus,
  ChevronDown,
  ChevronUp,
  Pencil,
  Trash2,
} from "lucide-react";

function formatDate(value, options = {}) {
  if (!value) return "No date specified";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "No date specified";

  return date.toLocaleDateString("en-PH", options);
}

export default function ProgramCard({
  program,
  expanded,
  onToggle,
  onAddEvent,
  onEditEvent,
  onDeleteEvent,
  onDeleteProgram,
}) {
  const events = program.events || [];

  return (
    <div className="transition hover:bg-slate-50/40">
      <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#dbeafe] bg-[#eff6ff] text-[#294F85]">
            <BriefcaseBusiness size={19} />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-slate-800">
              {program.title}
            </h3>

            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-400">
              <span className="font-semibold tracking-wide text-[#3B65A0]">
                {program.shortTitle}
              </span>

              <span>
                {events.length} {events.length === 1 ? "event" : "events"}
              </span>

              {program.createdAt && (
                <span className="inline-flex items-center gap-1">
                  <CalendarDays size={12} />
                  Added{" "}
                  {formatDate(program.createdAt, {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
     

          <button
            type="button"
            onClick={() => onAddEvent(program)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#294F85]/20 bg-[#eff6ff] px-3 py-2 text-[11px] font-semibold text-[#294F85] transition hover:bg-[#dbeafe]"
          >
            <Plus size={14} />
            Add Event
          </button>

          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-600 transition hover:bg-slate-100"
          >
            {expanded ? (
              <>
                Hide Events <ChevronUp size={14} />
              </>
            ) : (
              <>
                View Events <ChevronDown size={14} />
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onDeleteProgram(program)}
            title="Delete program"
            aria-label={`Delete ${program.title}`}
            className="rounded-lg border border-red-100 p-2 text-red-500 transition hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:pl-20">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div>
              <h4 className="text-xs font-bold text-slate-700">
                Program Events
              </h4>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Events registered under {program.shortTitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onAddEvent(program)}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#294F85] hover:underline"
            >
              <Plus size={14} />
              Add Event
            </button>
          </div>

          {events.length === 0 ? (
            <div className="rounded-lg border border-dashed border-slate-200 bg-white px-4 py-7 text-center">
              <CalendarDays size={20} className="mx-auto text-slate-300" />
              <p className="mt-2 text-xs font-semibold text-slate-600">
                No events added yet
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Add an event to keep track of this program's activities.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 overflow-hidden rounded-lg border border-slate-200 bg-white">
              {events.map((event) => (
                <div
                  key={event._id}
                  className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#eff6ff] text-[#3B65A0]">
                      <CalendarDays size={15} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800">
                        {event.eventName}
                      </p>

                      <p className="mt-1 text-[11px] text-[#3B65A0]">
                        {formatDate(event.eventDate, {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>

                      {event.remarks && (
                        <p className="mt-1 break-words text-[11px] leading-relaxed text-slate-500">
                          {event.remarks}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 sm:justify-end">
                    <button
                      type="button"
                      onClick={() => onEditEvent(program, event)}
                      title="Edit event"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-[#294F85]"
                    >
                      <Pencil size={15} />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteEvent(program, event)}
                      title="Delete event"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
