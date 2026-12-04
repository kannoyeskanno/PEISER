import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  BriefcaseBusiness,
  X,
  LoaderCircle,
  Pencil,
  CalendarDays,
} from "lucide-react";

import EmptyState from "../../clients/components/common/EmptyState";

const API_URL = import.meta.env.VITE_API_URL;

function ProgramModal({ open, onClose, onSave, saving }) {
  const [title, setTitle] = useState("");
  const [shortTitle, setShortTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setTitle("");
      setShortTitle("");
      setError("");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape" && !saving) onClose();
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open, saving, onClose]);

  if (!open) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!title.trim() || !shortTitle.trim()) {
      setError("Both program fields are required.");
      return;
    }

    try {
      await onSave({
        title: title.trim(),
        shortTitle: shortTitle.trim(),
      });

      onClose();
    } catch (err) {
      setError(err.message || "Unable to save program.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3B65A0]">
              <BriefcaseBusiness size={14} />
              Program Management
            </div>
            <h2 className="text-lg font-bold text-slate-800">
              Add PESO Program
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Enter the program name and its shortened title.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-700">
              Program Title <span className="text-red-500">*</span>
            </label>
            <input
              autoFocus
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter full program title"
              maxLength={150}
              className="w-full border border-slate-300 px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#3B65A0] focus:ring-2 focus:ring-[#3B65A0]/10"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-slate-700">
              Shortened Title <span className="text-red-500">*</span>
            </label>
            <input
              value={shortTitle}
              onChange={(event) => setShortTitle(event.target.value)}
              placeholder="e.g. GIP, TUPAD, SPES"
              maxLength={30}
              className="w-full border border-slate-300 px-3.5 py-3 text-sm uppercase text-slate-800 outline-none transition placeholder:normal-case placeholder:text-slate-400 focus:border-[#3B65A0] focus:ring-2 focus:ring-[#3B65A0]/10"
            />
            <p className="mt-1.5 text-[11px] text-slate-400">
              Use the commonly recognized acronym or abbreviation.
            </p>
          </div>

          {error && (
            <p className="border border-red-100 bg-red-50 px-3 py-2.5 text-xs text-red-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-[#294F85] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#203E6B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving && <LoaderCircle size={14} className="animate-spin" />}
              {saving ? "Saving..." : "Save Program"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function ProgramsPage() {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const fetchPrograms = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/programs`, {
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load programs.");
      }

      setPrograms(
        Array.isArray(result) ? result : result.programs || result.data || [],
      );
    } catch (err) {
      setError(err.message || "Unable to load programs.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrograms();
  }, [fetchPrograms]);

  const handleAddProgram = async (programData) => {
    try {
      setSaving(true);

      const response = await fetch(`${API_URL}/programs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(programData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to add program.");
      }

      await fetchPrograms();
    } finally {
      setSaving(false);
    }
  };

  const filteredPrograms = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return programs;

    return programs.filter((program) =>
      [program.title, program.shortTitle]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(keyword)),
    );
  }, [programs, search]);

  return (
    <div className="min-w-0 space-y-6 pb-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#3B65A0]">
            <BriefcaseBusiness size={14} />
            Management
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            PESO Programs
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage and maintain the programs administered by the PESO office.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 bg-[#294F85] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#203E6B]"
        >
          <Plus size={17} />
          Add Program
        </button>
      </div>

      {/* Program content */}
      <section className="border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              Program Directory
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {programs.length} {programs.length === 1 ? "program" : "programs"}{" "}
              registered
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search programs..."
              className="w-full border border-slate-200 py-2.5 pl-9 pr-3 text-xs outline-none transition focus:border-[#3B65A0]"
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
              onClick={fetchPrograms}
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
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-2 bg-[#294F85] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#203E6B]"
                >
                  <Plus size={15} />
                  Add First Program
                </button>
              ) : null
            }
          />
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredPrograms.map((program, index) => (
              <div
                key={program._id}
                className="flex flex-col gap-3 px-5 py-4 transition hover:bg-slate-50/70 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#dbeafe] bg-[#eff6ff] text-[#294F85]">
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
                      {program.createdAt && (
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays size={12} />
                          Added{" "}
                          {new Date(program.createdAt).toLocaleDateString(
                            "en-PH",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            },
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:justify-end">
                  <span className="border border-emerald-100 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                    Active
                  </span>
                </div>
              </div>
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

      <ProgramModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleAddProgram}
        saving={saving}
      />
    </div>
  );
}
