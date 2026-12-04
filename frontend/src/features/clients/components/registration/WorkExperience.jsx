import { Plus, Trash2 } from "lucide-react";
import { SectionHeading, SelectInput, TextInput } from "./FormComponents";

const employmentStatuses = [
  "Permanent / Regular",
  "Contractual",
  "Contract of Service",
  "Job Order",
  "Probationary",
  "Part-time",
  "Temporary",
  "Casual",
  "Seasonal",
  "Self-Employed",
  "Others",
];

const createWorkRecord = () => ({
  companyName: "",
  companyAddress: "",
  position: "",
  monthsWorked: "",
  employmentStatus: "",
  otherEmploymentStatus: "",
});

export default function WorkExperience({ form, update }) {
  const experiences = form.workExperiences || [];

  const addExperience = () => {
    update("workExperiences", [...experiences, createWorkRecord()]);
  };

  const updateExperience = (index, field, value) => {
    update(
      "workExperiences",
      experiences.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    );
  };

  const removeExperience = (index) => {
    update(
      "workExperiences",
      experiences.filter((_, i) => i !== index),
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Work Experience"
        description="Provide the client's previous and current employment history. You may add multiple work experience records."
      />

      {experiences.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
          <p className="text-sm font-medium text-slate-600">
            No work experience added yet.
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Add the client's previous or current employment.
          </p>
        </div>
      )}

      {experiences.map((item, index) => (
        <section
          key={index}
          className="rounded-xl border border-slate-200 bg-white p-5"
        >
          <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-semibold text-slate-800">
              Work Experience {index + 1}
            </h3>

            <button
              type="button"
              onClick={() => removeExperience(index)}
              className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
              aria-label={`Remove work experience ${index + 1}`}
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput
              label="Company / Employer Name"
              value={item.companyName}
              onChange={(e) =>
                updateExperience(index, "companyName", e.target.value)
              }
              placeholder="Enter company or employer name"
            />

            <TextInput
              label="Company Address (City / Municipality)"
              value={item.companyAddress}
              onChange={(e) =>
                updateExperience(index, "companyAddress", e.target.value)
              }
              placeholder="Enter city or municipality"
            />

            <TextInput
              label="Position / Occupation"
              value={item.position}
              onChange={(e) =>
                updateExperience(index, "position", e.target.value)
              }
              placeholder="Enter position held"
            />

            <TextInput
              label="Number of Months"
              type="number"
              min="0"
              value={item.monthsWorked}
              onChange={(e) =>
                updateExperience(index, "monthsWorked", e.target.value)
              }
              placeholder="e.g. 12"
            />

            <div className="sm:col-span-2">
              <SelectInput
                label="Employment Status"
                options={employmentStatuses}
                value={item.employmentStatus}
                onChange={(e) => {
                  const value = e.target.value;

                  update(
                    "workExperiences",
                    experiences.map((experience, i) =>
                      i === index
                        ? {
                            ...experience,
                            employmentStatus: value,
                            otherEmploymentStatus: "",
                          }
                        : experience,
                    ),
                  );
                }}
              />
            </div>

            {item.employmentStatus === "Others" && (
              <div className="sm:col-span-2">
                <TextInput
                  label="Specify Employment Status"
                  value={item.otherEmploymentStatus}
                  onChange={(e) =>
                    updateExperience(
                      index,
                      "otherEmploymentStatus",
                      e.target.value,
                    )
                  }
                  placeholder="Enter employment status"
                />
              </div>
            )}
          </div>
        </section>
      ))}

      <button
        type="button"
        onClick={addExperience}
        className="flex items-center gap-2 rounded-lg border border-peso-200 bg-peso-50 px-4 py-2.5 text-xs font-semibold text-peso-700 transition hover:bg-peso-100"
      >
        <Plus size={16} />
        Add Work Experience
      </button>
    </div>
  );
}
