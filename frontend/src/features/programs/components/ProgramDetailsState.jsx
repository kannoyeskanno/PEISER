import { BriefcaseBusiness, LoaderCircle, RefreshCw } from "lucide-react";

export function ProgramDetailsLoading() {
  return (
    <div className="flex min-h-96 items-center justify-center gap-3 text-sm text-slate-500">
      <LoaderCircle size={20} className="animate-spin text-[#3B65A0]" />
      Loading program details...
    </div>
  );
}

export function ProgramDetailsError({ error, onRetry, onBack }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">
      <BriefcaseBusiness size={32} className="mx-auto text-slate-300" />

      <h2 className="mt-4 text-lg font-bold text-slate-800">
        Unable to load program
      </h2>

      <p className="mt-2 text-sm text-red-500">
        {error || "Program not found."}
      </p>

      <div className="mt-5 flex justify-center gap-2">
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 rounded-lg bg-[#294F85] px-4 py-2.5 text-xs font-semibold text-white"
        >
          <RefreshCw size={14} />
          Try Again
        </button>

        <button
          onClick={onBack}
          className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600"
        >
          Back to Programs
        </button>
      </div>
    </div>
  );
}
