import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  BriefcaseBusiness,
  Building2,
  MapPin,
  Phone,
  Banknote,
  X,
  Save,
  LoaderCircle,
  Eye,
  Pencil,
  Trash2,
  Users,
  ClipboardList,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL;
const ENDPOINT = `${API_URL}/job-vacancies`;

const employmentTypes = [
  "Full-time",
  "Part-time",
  "Contractual",
  "Temporary",
  "Casual",
  "Project-based",
  "Internship",
  "Seasonal",
];

const emptyForm = {
  companyName: "",
  birRegistered: "Yes",
  tin: "",
  position: "",
  salary: "",
  employmentType: "",
  jobDescription: "",
  address: "",
  contactNumber: "",
};

const inputClass =
  "w-full border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#3B65A0] focus:ring-2 focus:ring-blue-100";

const labelClass = "mb-1.5 block text-xs font-semibold text-slate-600";

function Field({ label, required, children }) {
  return (
    <div>
      <label className={labelClass}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

function VacancyModal({ open, onClose, onSave, initialData, saving }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm(initialData || emptyForm);
      setError("");
    }
  }, [open, initialData]);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (event.key === "Escape" && !saving) onClose();
    };

    document.addEventListener("keydown", handleEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose, saving]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const requiredFields = [
      ["companyName", "Company name"],
      ["position", "Position"],
      ["employmentType", "Type of employment"],
      ["jobDescription", "Job description"],
      ["address", "Company address"],
      ["contactNumber", "Contact number"],
    ];

    for (const [field, label] of requiredFields) {
      if (!form[field]?.trim()) {
        setError(`${label} is required.`);
        return;
      }
    }

    if (form.birRegistered === "Yes" && !form.tin.trim()) {
      setError("Please enter the company's TIN.");
      return;
    }

    try {
      await onSave({
        ...form,
        companyName: form.companyName.trim(),
        tin: form.tin.trim(),
        position: form.position.trim(),
        salary: form.salary.trim(),
        jobDescription: form.jobDescription.trim(),
        address: form.address.trim(),
        contactNumber: form.contactNumber.trim(),
      });
    } catch (err) {
      setError(err.message || "Unable to save job vacancy.");
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="vacancy-modal-title"
        className="my-auto flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden bg-white shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center bg-blue-50 text-[#294F85]">
              <BriefcaseBusiness size={20} />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#3B65A0]">
                Employment Services
              </p>
              <h2
                id="vacancy-modal-title"
                className="text-lg font-bold text-[#172B49]"
              >
                {initialData?._id ? "Edit Job Vacancy" : "Add Job Vacancy"}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="flex h-9 w-9 items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-7 overflow-y-auto px-5 py-6 sm:px-7">
            {/* Company Information */}
            <section>
              <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Building2 size={17} className="text-[#3B65A0]" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#172B49]">
                  Company Information
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field label="Company Name" required>
                    <input
                      value={form.companyName}
                      onChange={(e) =>
                        updateField("companyName", e.target.value)
                      }
                      placeholder="Enter registered company name"
                      className={inputClass}
                    />
                  </Field>
                </div>

                <Field label="BIR Registered" required>
                  <select
                    value={form.birRegistered}
                    onChange={(e) =>
                      updateField("birRegistered", e.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </Field>

                <Field label="Tax Identification Number (TIN)">
                  <input
                    value={form.tin}
                    onChange={(e) => updateField("tin", e.target.value)}
                    placeholder="Enter company TIN"
                    className={inputClass}
                    disabled={form.birRegistered !== "Yes"}
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Company Address" required>
                    <input
                      value={form.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      placeholder="Street, Barangay, Municipality, Province"
                      className={inputClass}
                    />
                  </Field>
                </div>

                <Field label="Contact Number" required>
                  <input
                    type="tel"
                    value={form.contactNumber}
                    onChange={(e) =>
                      updateField("contactNumber", e.target.value)
                    }
                    placeholder="09XXXXXXXXX"
                    className={inputClass}
                  />
                </Field>
              </div>
            </section>

            {/* Vacancy Information */}
            <section>
              <div className="mb-4 flex items-center gap-2 border-b border-slate-100 pb-3">
                <BriefcaseBusiness size={17} className="text-[#3B65A0]" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#172B49]">
                  Job Vacancy Information
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Position" required>
                  <input
                    value={form.position}
                    onChange={(e) => updateField("position", e.target.value)}
                    placeholder="e.g. Administrative Assistant"
                    className={inputClass}
                  />
                </Field>

                <Field label="Type of Employment" required>
                  <select
                    value={form.employmentType}
                    onChange={(e) =>
                      updateField("employmentType", e.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="">Select employment type</option>
                    {employmentTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Salary">
                    <input
                      value={form.salary}
                      onChange={(e) => updateField("salary", e.target.value)}
                      placeholder="e.g. ₱15,000 - ₱18,000 / month or Negotiable"
                      className={inputClass}
                    />
                  </Field>
                </div>

                <div className="sm:col-span-2">
                  <Field label="Job Description" required>
                    <textarea
                      rows={5}
                      value={form.jobDescription}
                      onChange={(e) =>
                        updateField("jobDescription", e.target.value)
                      }
                      placeholder="Describe the duties, responsibilities, and qualifications for this position..."
                      className={`${inputClass} resize-y`}
                    />
                  </Field>
                </div>
              </div>
            </section>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
              >
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-200 bg-white px-5 py-4 sm:px-7">
            <p className="hidden text-[10px] text-slate-400 sm:block">
              Fields marked with * are required.
            </p>

            <div className="ml-auto flex gap-2">
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="px-5 py-2.5 text-xs font-semibold text-slate-500 hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 bg-[#294F85] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#203E6B] disabled:opacity-60"
              >
                {saving ? (
                  <LoaderCircle size={15} className="animate-spin" />
                ) : (
                  <Save size={15} />
                )}
                {saving ? "Saving..." : "Save Vacancy"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

function VacancyDetails({ vacancy, onClose }) {
  if (!vacancy) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6">
      <div className="my-auto w-full max-w-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#3B65A0]">
              Vacancy Information
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#172B49]">
              {vacancy.position}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center text-slate-400 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="max-h-[75vh] space-y-6 overflow-y-auto p-6">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Company
            </p>
            <p className="mt-1 text-base font-bold text-[#172B49]">
              {vacancy.companyName}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              ["BIR Registered", vacancy.birRegistered || "—"],
              ["TIN", vacancy.tin || "—"],
              ["Salary", vacancy.salary || "Not specified"],
              ["Employment Type", vacancy.employmentType || "—"],
              ["Contact Number", vacancy.contactNumber || "—"],
              ["Address", vacancy.address || "—"],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {label}
                </p>
                <p className="mt-1 break-words text-sm font-medium text-slate-700">
                  {value}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 pt-5">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Job Description
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
              {vacancy.jobDescription || "No description provided."}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-200 px-6 py-4 text-right">
          <button
            onClick={onClose}
            className="bg-[#294F85] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#203E6B]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function EmploymentPage() {
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingVacancy, setEditingVacancy] = useState(null);
  const [viewingVacancy, setViewingVacancy] = useState(null);

  const fetchVacancies = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(ENDPOINT, {
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load job vacancies.");
      }

      setVacancies(
        Array.isArray(result)
          ? result
          : result.vacancies || result.jobVacancies || result.data || [],
      );
    } catch (err) {
      setError(err.message || "Unable to load job vacancies.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVacancies();
  }, [fetchVacancies]);

  const filteredVacancies = useMemo(() => {
    const term = search.trim().toLowerCase();

    if (!term) return vacancies;

    return vacancies.filter((vacancy) =>
      [
        vacancy.companyName,
        vacancy.position,
        vacancy.employmentType,
        vacancy.address,
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(term)),
    );
  }, [vacancies, search]);

  const handleSave = async (payload) => {
    try {
      setSaving(true);

      const isEditing = Boolean(editingVacancy?._id);
      const url = isEditing ? `${ENDPOINT}/${editingVacancy._id}` : ENDPOINT;

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to save job vacancy.");
      }

      await fetchVacancies();
      setModalOpen(false);
      setEditingVacancy(null);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (vacancy) => {
    const confirmed = window.confirm(
      `Delete the vacancy for ${vacancy.position} at ${vacancy.companyName}?`,
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${ENDPOINT}/${vacancy._id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete vacancy.");
      }

      await fetchVacancies();
    } catch (err) {
      window.alert(err.message || "Unable to delete vacancy.");
    }
  };

  const openCreateModal = () => {
    setEditingVacancy(null);
    setModalOpen(true);
  };

  const openEditModal = (vacancy) => {
    setEditingVacancy({
      ...vacancy,
      birRegistered: vacancy.birRegistered || "Yes",
      tin: vacancy.tin || "",
      salary: vacancy.salary || "",
    });
    setModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3B65A0]">
            <BriefcaseBusiness size={13} />
            PESO Management System
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#172B49]">
            Employment Services
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage company information and available job vacancies.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center gap-2 bg-[#294F85] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#203E6B]"
        >
          <Plus size={16} />
          Add Job Vacancy
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Total Vacancies
            </p>
            <BriefcaseBusiness size={18} className="text-[#3B65A0]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#172B49]">
            {vacancies.length}
          </p>
        </div>

        <div className="border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Companies</p>
            <Building2 size={18} className="text-[#3B65A0]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#172B49]">
            {new Set(vacancies.map((v) => v.companyName)).size}
          </p>
        </div>

        <div className="border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Employment Types
            </p>
            <Users size={18} className="text-[#3B65A0]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#172B49]">
            {
              new Set(vacancies.map((v) => v.employmentType).filter(Boolean))
                .size
            }
          </p>
        </div>
      </div>

      {/* Vacancy List */}
      <div className="border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-bold text-[#172B49]">
              Job Vacancy Records
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              List of companies and their available positions
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search company or position..."
              className="w-full border border-slate-200 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#3B65A0] focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 border-b border-red-100 bg-red-50 px-5 py-3 text-xs text-red-700">
            <AlertCircle size={15} />
            {error}
            <button
              onClick={fetchVacancies}
              className="ml-auto font-bold underline"
            >
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-20 text-sm text-slate-400">
            <LoaderCircle size={18} className="animate-spin" />
            Loading job vacancies...
          </div>
        ) : filteredVacancies.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center bg-blue-50 text-[#294F85]">
              <ClipboardList size={25} />
            </div>
            <h3 className="text-sm font-bold text-slate-700">
              {search ? "No matching vacancies" : "No job vacancies yet"}
            </h3>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              {search
                ? "Try searching with another company name or position."
                : "Add a company and its available job positions to get started."}
            </p>
            {!search && (
              <button
                onClick={openCreateModal}
                className="mt-4 inline-flex items-center gap-2 bg-[#294F85] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#203E6B]"
              >
                <Plus size={14} />
                Add Job Vacancy
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left">
                <thead className="bg-slate-50">
                  <tr className="border-b border-slate-200">
                    <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Company / Position
                    </th>
                    <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Employment Type
                    </th>
                    <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Salary
                    </th>
                    <th className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Contact
                    </th>
                    <th className="px-5 py-3 text-right text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredVacancies.map((vacancy) => (
                    <tr
                      key={vacancy._id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <p className="text-sm font-bold text-[#172B49]">
                          {vacancy.companyName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {vacancy.position}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-[#294F85]">
                          {vacancy.employmentType}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-xs text-slate-600">
                        {vacancy.salary || "Not specified"}
                      </td>

                      <td className="px-5 py-4 text-xs text-slate-600">
                        {vacancy.contactNumber}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => setViewingVacancy(vacancy)}
                            title="View details"
                            className="flex h-8 w-8 items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-[#294F85]"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => openEditModal(vacancy)}
                            title="Edit vacancy"
                            className="flex h-8 w-8 items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-[#294F85]"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            onClick={() => handleDelete(vacancy)}
                            title="Delete vacancy"
                            className="flex h-8 w-8 items-center justify-center text-slate-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile List */}
            <div className="divide-y divide-slate-100 md:hidden">
              {filteredVacancies.map((vacancy) => (
                <div key={vacancy._id} className="space-y-3 p-4">
                  <div>
                    <p className="text-sm font-bold text-[#172B49]">
                      {vacancy.companyName}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {vacancy.position}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-[10px] text-slate-500">
                    <span className="bg-blue-50 px-2 py-1 font-semibold text-[#294F85]">
                      {vacancy.employmentType}
                    </span>
                    <span>{vacancy.salary || "Salary not specified"}</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 pt-2">
                    <span className="text-xs text-slate-500">
                      {vacancy.contactNumber}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setViewingVacancy(vacancy)}
                        className="flex h-8 w-8 items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-[#294F85]"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => openEditModal(vacancy)}
                        className="flex h-8 w-8 items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-[#294F85]"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(vacancy)}
                        className="flex h-8 w-8 items-center justify-center text-slate-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {!loading && filteredVacancies.length > 0 && (
          <div className="border-t border-slate-200 px-5 py-3 text-[10px] text-slate-400">
            Showing {filteredVacancies.length} of {vacancies.length} job
            vacancies
          </div>
        )}
      </div>

      <VacancyModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingVacancy(null);
        }}
        onSave={handleSave}
        initialData={editingVacancy}
        saving={saving}
      />

      <VacancyDetails
        vacancy={viewingVacancy}
        onClose={() => setViewingVacancy(null)}
      />
    </div>
  );
}
