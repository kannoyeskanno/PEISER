import { ArrowLeft, BriefcaseBusiness, RefreshCw } from "lucide-react";
import { FileSpreadsheet, LoaderCircle } from "lucide-react";
export default function ProgramDetailsHeader({
  program,
  onBack,
  onRefresh,
  onExport,
  exportLoading,
}) {
  if (!program) return null;

  return (
    <>
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-[#294F85]"
      >
        <ArrowLeft size={15} />
        Back to Program Directory
      </button>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#294F85]">
              <BriefcaseBusiness size={22} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-[#3B65A0]">
                {program.shortTitle}
              </p>

              <h1 className="mt-1 text-xl font-bold text-slate-800 sm:text-2xl">
                {program.title}
              </h1>

              <p className="mt-2 text-xs text-slate-400">
                Program Monitoring and Client Participation Records
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <RefreshCw size={14} />
            Refresh Data
          </button>
          
        </div>
      </section>
    </>
  );
}
