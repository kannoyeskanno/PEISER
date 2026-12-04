import { Building2, MapPin } from "lucide-react";
import { EMPLOYMENT_TYPES } from "./clientActionConstants";
import { Field, inputClass } from "./ActionFormPrimitives";

const PEIS_STATUSES = [
  {
    value: "PEIS Registered",
    description: "Client is registered in PEIS",
  },
  {
    value: "Non-PEIS Registered",
    description: "Client is not registered in PEIS",
  },
];

export default function PlacementDetails({ form, updateForm, saving }) {
  return (
    <div className="space-y-5 rounded-xl border border-blue-200 bg-blue-50/40 p-4 sm:p-5">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#294F85] shadow-sm">
          <Building2 size={17} />
        </div>

        <div>
          <h4 className="text-xs font-bold text-[#172B49]">
            Placement Information
          </h4>
          <p className="mt-1 text-[10px] leading-4 text-slate-500">
            Provide the employer and employment details for this placement.
          </p>
        </div>
      </div>

      <div>
        <label className="mb-3 block text-xs font-semibold text-slate-600">
          PEIS Registration Status
          <span className="ml-1 text-red-500">*</span>
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {PEIS_STATUSES.map((option) => (
            <label
              key={option.value}
              className={`flex cursor-pointer items-start gap-3 rounded-lg border bg-white p-3 transition ${
                form.peisRegistrationStatus === option.value
                  ? "border-[#3B65A0] ring-2 ring-blue-100"
                  : "border-slate-200 hover:border-slate-300"
              }`}
            >
              <input
                type="radio"
                name="peisRegistrationStatus"
                value={option.value}
                checked={form.peisRegistrationStatus === option.value}
                onChange={(event) =>
                  updateForm("peisRegistrationStatus", event.target.value)
                }
                className="mt-0.5 h-4 w-4 accent-[#294F85]"
                disabled={saving}
              />

              <span>
                <span className="block text-xs font-bold text-slate-700">
                  {option.value}
                </span>
                <span className="mt-1 block text-[10px] text-slate-400">
                  {option.description}
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Employer Name" required>
          <input
            type="text"
            value={form.employerName}
            onChange={(event) => updateForm("employerName", event.target.value)}
            placeholder="Enter employer or company name"
            className={inputClass}
            disabled={saving}
          />
        </Field>

        <Field label="Position" required>
          <input
            type="text"
            value={form.position}
            onChange={(event) => updateForm("position", event.target.value)}
            placeholder="Enter position"
            className={inputClass}
            disabled={saving}
          />
        </Field>

        <Field label="Employer Address" required className="sm:col-span-2">
          <div className="relative">
            <MapPin
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={form.employerAddress}
              onChange={(event) =>
                updateForm("employerAddress", event.target.value)
              }
              placeholder="Enter employer address"
              className={`${inputClass} pl-9`}
              disabled={saving}
            />
          </div>
        </Field>

        <Field label="Type of Employment" required>
          <select
            value={form.employmentType}
            onChange={(event) =>
              updateForm("employmentType", event.target.value)
            }
            className={inputClass}
            disabled={saving}
          >
            <option value="">Select employment type</option>
            {EMPLOYMENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Date of Employment" required>
          <input
            type="date"
            value={form.employmentDate}
            onChange={(event) =>
              updateForm("employmentDate", event.target.value)
            }
            className={inputClass}
            disabled={saving}
          />
        </Field>
      </div>
    </div>
  );
}
