import { useCallback, useEffect, useRef, useState } from "react";
import {
  X,
  CalendarDays,
  UserRound,
  BriefcaseBusiness,
  LoaderCircle,
  Save,
  ClipboardList,
  ChevronDown,
  Check,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;

const inputClass =
  "w-full border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#3B65A0] focus:ring-2 focus:ring-blue-100";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function ClientActionsDrawer({ open, onClose, client, onSave }) {
  const [programs, setPrograms] = useState([]);
  const [loadingPrograms, setLoadingPrograms] = useState(false);
  const [programDropdownOpen, setProgramDropdownOpen] = useState(false);
  const [form, setForm] = useState({
    programId: "",
    month: "",
    year: String(new Date().getFullYear()),
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const dropdownRef = useRef(null);

  const fetchPrograms = useCallback(async () => {
    try {
      setLoadingPrograms(true);
      setError("");

      const response = await fetch(`${API_URL}/programs`, {
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load PESO programs.");
      }

      setPrograms(
        Array.isArray(result) ? result : result.programs || result.data || [],
      );
    } catch (err) {
      setError(err.message || "Unable to load PESO programs.");
    } finally {
      setLoadingPrograms(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return;

    setForm({
      programId: "",
      month: "",
      year: String(new Date().getFullYear()),
    });
    setError("");
    setProgramDropdownOpen(false);
    fetchPrograms();
  }, [open, client?._id, fetchPrograms]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        if (programDropdownOpen) {
          setProgramDropdownOpen(false);
        } else if (!saving) {
          onClose();
        }
      }
    };

    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProgramDropdownOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [open, onClose, saving, programDropdownOpen]);

  const updateForm = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const fullName = [
    client?.firstName,
    client?.middleName,
    client?.lastName,
    client?.suffix,
  ]
    .filter(Boolean)
    .join(" ");

  const initials = `${client?.firstName?.[0] || ""}${
    client?.lastName?.[0] || ""
  }`.toUpperCase();

  const registeredDate = client?.createdAt
    ? new Date(client.createdAt).toISOString().slice(0, 10)
    : "";

  const selectedProgram = programs.find(
    (program) => program._id === form.programId,
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.programId) {
      setError("Please select a PESO program.");
      return;
    }

    if (!form.month) {
      setError("Please select the program month.");
      return;
    }

    if (!form.year || !/^\d{4}$/.test(form.year)) {
      setError("Please enter a valid program year.");
      return;
    }

    try {
      setSaving(true);

      await onSave({
        clientId: client._id,
        programId: form.programId,
        programTitle: selectedProgram?.title,
        shortTitle: selectedProgram?.shortTitle,
        programMonth: form.month,
        programYear: Number(form.year),
      });

      onClose();
    } catch (err) {
      setError(err.message || "Unable to register client to program.");
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="client-actions-title"
        className="my-auto flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-sm bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#eff6ff] text-[#294F85]">
              <ClipboardList size={20} />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#3B65A0]">
                Client Management
              </p>
              <h2
                id="client-actions-title"
                className="mt-0.5 text-lg font-bold text-[#172B49]"
              >
                PESO Program Registration
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="flex h-9 w-9 items-center justify-center text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 disabled:opacity-50"
            aria-label="Close modal"
          >
            <X size={21} />
          </button>
        </div>

        {/* Client Information */}
        <div className="shrink-0 border-b border-slate-200 bg-[#172B49] px-5 py-5 text-white sm:px-7">
          <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-[1fr_230px]">
            <div className="flex min-w-0 items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-white/15 bg-white/10 text-base font-bold">
                {initials || <UserRound size={22} />}
              </div>

              <div className="min-w-0">
                <p className="break-words text-lg font-bold">
                  {fullName || "Unnamed Client"}
                </p>
                <p className="mt-1 text-xs text-blue-200">
                  {client?.clientCode || "No client code assigned"}
                </p>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[9px] font-semibold uppercase tracking-wider text-blue-200">
                Date Registered
              </label>

              <div className="relative">
                <CalendarDays
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="date"
                  value={registeredDate}
                  disabled
                  className="w-full cursor-not-allowed border border-white/10 bg-slate-100 py-2.5 pl-9 pr-3 text-xs font-semibold text-slate-500 opacity-100"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 overflow-y-auto bg-white px-5 py-6 sm:px-7">
            {/* Section Heading */}
            <div className="mb-6 flex items-center gap-3 border-b border-slate-200 pb-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#eff6ff] text-[#294F85]">
                <BriefcaseBusiness size={19} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  Program Details
                </h3>
                <p className="mt-0.5 text-xs text-slate-400">
                  Select a program and specify its registration period.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {/* Transaction Dropdown */}
              <div ref={dropdownRef} className="relative">
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  Transaction <span className="text-red-500">*</span>
                </label>

                <button
                  type="button"
                  onClick={() => setProgramDropdownOpen((prev) => !prev)}
                  disabled={saving || loadingPrograms}
                  aria-expanded={programDropdownOpen}
                  className={`flex min-h-[54px] w-full items-center justify-between border bg-white px-3 py-2.5 text-left outline-none transition focus:border-[#3B65A0] focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                    programDropdownOpen
                      ? "border-[#3B65A0] ring-2 ring-blue-100"
                      : "border-slate-200"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    {selectedProgram ? (
                      <>
                        <p className="truncate text-sm font-bold text-[#172B49]">
                          {selectedProgram.shortTitle}
                        </p>
                        <p className="mt-0.5 text-[8px] leading-3 text-slate-500">
                          {selectedProgram.title}
                        </p>
                      </>
                    ) : (
                      <span className="text-sm text-slate-400">
                        {loadingPrograms
                          ? "Loading PESO programs..."
                          : "Select PESO program"}
                      </span>
                    )}
                  </div>

                  {loadingPrograms ? (
                    <LoaderCircle
                      size={16}
                      className="ml-3 shrink-0 animate-spin text-slate-400"
                    />
                  ) : (
                    <ChevronDown
                      size={17}
                      className={`ml-3 shrink-0 text-slate-400 transition-transform ${
                        programDropdownOpen ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {programDropdownOpen && (
                  <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-64 overflow-y-auto border border-slate-200 bg-white shadow-xl">
                    {programs.length > 0 ? (
                      programs.map((program) => {
                        const isSelected = form.programId === program._id;

                        return (
                          <button
                            key={program._id}
                            type="button"
                            onClick={() => {
                              updateForm("programId", program._id);
                              setProgramDropdownOpen(false);
                            }}
                            className={`flex w-full items-center justify-between gap-3 border-b border-slate-100 px-3 py-3 text-left transition last:border-0 hover:bg-blue-50 ${
                              isSelected ? "bg-blue-50" : "bg-white"
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-[#172B49]">
                                {program.shortTitle}
                              </p>
                              <p className="mt-0.5 text-[8px] leading-3 text-slate-500">
                                {program.title}
                              </p>
                            </div>

                            {isSelected && (
                              <Check
                                size={16}
                                className="shrink-0 text-[#294F85]"
                              />
                            )}
                          </button>
                        );
                      })
                    ) : (
                      <p className="px-4 py-5 text-center text-xs text-slate-400">
                        No PESO programs found.
                      </p>
                    )}
                  </div>
                )}

                {loadingPrograms && (
                  <p className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-400">
                    <LoaderCircle size={12} className="animate-spin" />
                    Loading available programs...
                  </p>
                )}

                {!loadingPrograms && programs.length === 0 && (
                  <p className="mt-2 text-[11px] text-amber-600">
                    No PESO programs found. Add a program in PESO Programs
                    first.
                  </p>
                )}
              </div>

              {/* Registration Period */}
              <div className="border-t border-slate-100 pt-5">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Registration Period
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-600">
                      Program Month <span className="text-red-500">*</span>
                    </label>

                    <select
                      value={form.month}
                      onChange={(e) => updateForm("month", e.target.value)}
                      className={inputClass}
                      disabled={saving}
                    >
                      <option value="">Select month</option>
                      {months.map((month) => (
                        <option key={month} value={month}>
                          {month}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-600">
                      Program Year <span className="text-red-500">*</span>
                    </label>

                    <input
                      type="number"
                      min="2000"
                      max="2100"
                      value={form.year}
                      onChange={(e) => updateForm("year", e.target.value)}
                      placeholder="Enter year"
                      className={inputClass}
                      disabled={saving}
                    />
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-5 border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700"
              >
                {error}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="text-[10px] text-slate-400">
              Verify the selected program and registration period.
            </p>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="px-5 py-2.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving || loadingPrograms || programs.length === 0}
                className="inline-flex items-center justify-center gap-2 bg-[#294F85] px-6 py-2.5 text-xs font-semibold text-white transition hover:bg-[#203E6B] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <LoaderCircle size={15} className="animate-spin" />
                ) : (
                  <Save size={15} />
                )}
                {saving ? "Registering..." : "Register"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
