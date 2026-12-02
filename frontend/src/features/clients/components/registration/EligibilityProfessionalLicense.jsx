import { Plus, Trash2 } from "lucide-react";
import { SectionHeading, TextInput } from "./FormComponents";

const createEligibility = () => ({
  name: "",
  dateTaken: "",
});

const createLicense = () => ({
  name: "",
  validUntil: "",
});

export default function EligibilityProfessionalLicense({ form, update }) {
  const eligibilities = form.eligibilities || [];
  const professionalLicenses = form.professionalLicenses || [];

  const addEligibility = () => {
    if (eligibilities.length >= 2) return;

    update("eligibilities", [...eligibilities, createEligibility()]);
  };

  const updateEligibility = (index, field, value) => {
    update(
      "eligibilities",
      eligibilities.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    );
  };

  const removeEligibility = (index) => {
    update(
      "eligibilities",
      eligibilities.filter((_, i) => i !== index),
    );
  };

  const addLicense = () => {
    if (professionalLicenses.length >= 2) return;

    update("professionalLicenses", [...professionalLicenses, createLicense()]);
  };

  const updateLicense = (index, field, value) => {
    update(
      "professionalLicenses",
      professionalLicenses.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    );
  };

  const removeLicense = (index) => {
    update(
      "professionalLicenses",
      professionalLicenses.filter((_, i) => i !== index),
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Eligibility / Professional License"
        description="Provide the client's civil service eligibility and professional licenses, if applicable."
      />

      {/* CIVIL SERVICE ELIGIBILITY */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Eligibility (Civil Service)
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Add civil service or other government eligibility records.
            </p>
          </div>

          <span className="text-xs font-medium text-slate-500">
            {eligibilities.length}/2
          </span>
        </div>

        {eligibilities.length === 0 && (
          <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-xs text-slate-500">
            No eligibility records added.
          </p>
        )}

        <div className="space-y-4">
          {eligibilities.map((item, index) => (
            <div key={index} className="rounded-lg border border-slate-200 p-4">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-xs font-semibold text-slate-700">
                  Eligibility {index + 1}
                </h4>

                <button
                  type="button"
                  onClick={() => removeEligibility(index)}
                  className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                  aria-label={`Remove eligibility ${index + 1}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput
                  label="Eligibility Name"
                  value={item.name}
                  onChange={(e) =>
                    updateEligibility(index, "name", e.target.value)
                  }
                  placeholder="e.g. Career Service Professional"
                />

                <TextInput
                  label="Date Taken"
                  type="date"
                  value={item.dateTaken}
                  onChange={(e) =>
                    updateEligibility(index, "dateTaken", e.target.value)
                  }
                />
              </div>
            </div>
          ))}
        </div>

        {eligibilities.length < 2 && (
          <button
            type="button"
            onClick={addEligibility}
            className="mt-4 flex items-center gap-2 rounded-lg border border-peso-200 bg-peso-50 px-4 py-2.5 text-xs font-semibold text-peso-700 transition hover:bg-peso-100"
          >
            <Plus size={16} />
            Add Eligibility
          </button>
        )}
      </section>

      {/* PROFESSIONAL LICENSE */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Professional License (PRC)
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Add professional licenses issued by the Professional Regulation
              Commission.
            </p>
          </div>

          <span className="text-xs font-medium text-slate-500">
            {professionalLicenses.length}/2
          </span>
        </div>

        {professionalLicenses.length === 0 && (
          <p className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-xs text-slate-500">
            No professional licenses added.
          </p>
        )}

        <div className="space-y-4">
          {professionalLicenses.map((item, index) => (
            <div key={index} className="rounded-lg border border-slate-200 p-4">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-xs font-semibold text-slate-700">
                  Professional License {index + 1}
                </h4>

                <button
                  type="button"
                  onClick={() => removeLicense(index)}
                  className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                  aria-label={`Remove professional license ${index + 1}`}
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput
                  label="Professional License"
                  value={item.name}
                  onChange={(e) => updateLicense(index, "name", e.target.value)}
                  placeholder="e.g. Registered Nurse"
                />

                <TextInput
                  label="Valid Until"
                  type="date"
                  value={item.validUntil}
                  onChange={(e) =>
                    updateLicense(index, "validUntil", e.target.value)
                  }
                />
              </div>
            </div>
          ))}
        </div>

        {professionalLicenses.length < 2 && (
          <button
            type="button"
            onClick={addLicense}
            className="mt-4 flex items-center gap-2 rounded-lg border border-peso-200 bg-peso-50 px-4 py-2.5 text-xs font-semibold text-peso-700 transition hover:bg-peso-100"
          >
            <Plus size={16} />
            Add Professional License
          </button>
        )}
      </section>
    </div>
  );
}
