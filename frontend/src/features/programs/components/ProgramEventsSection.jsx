import { CalendarDays } from "lucide-react";

export default function ProgramEventsSection({ events = [] }) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-sm font-bold text-slate-800">Program Events</h2>

        <p className="mt-1 text-xs text-slate-400">
          Events registered under this program
        </p>
      </div>

      {events.length ? (
        <div className="flex flex-wrap gap-2 p-5">
          {events.map((event) => (
            <div
              key={event._id}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
            >
              <CalendarDays size={14} className="text-[#3B65A0]" />

              <span className="text-xs font-semibold text-slate-700">
                {event.eventName}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="px-5 py-8 text-center text-xs text-slate-400">
          No events registered under this program.
        </p>
      )}
    </section>
  );
}
