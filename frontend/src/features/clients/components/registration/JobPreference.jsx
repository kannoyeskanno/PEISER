import { SectionHeading, TextInput } from "./FormComponents";

const employmentTypes = ["FULL-TIME", "PART-TIME"];
const inputRows = [1, 2, 3];

export default function JobPreference({ form, update }) {
  const toggleEmploymentType = (value) => {
    const current = form.preferredEmploymentTypes || [];

    const normalizedCurrent = current.map((item) => String(item).toUpperCase());

    const updated = normalizedCurrent.includes(value)
      ? normalizedCurrent.filter((item) => item !== value)
      : [...normalizedCurrent, value];

    update("preferredEmploymentTypes", updated);
  };

  const updateArrayField = (field, index, value) => {
    const current = form[field] || ["", "", ""];
    const updated = [...current];

    updated[index] = value.toUpperCase();

    update(field, updated);
  };

  const handleLocationToggle = (field, locationsField, checked) => {
    update(field, checked);

    if (!checked) {
      update(locationsField, ["", "", ""]);
    }
  };

  const preferredTypes = (form.preferredEmploymentTypes || []).map((item) =>
    String(item).toUpperCase(),
  );

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Job Preference"
        description="Identify the client's preferred occupations and work locations."
      />

      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2">
        {/* PREFERRED OCCUPATION */}
        <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="mb-5 border-b border-slate-100 pb-3 text-sm font-semibold text-slate-800">
            Preferred Occupation
          </h3>

          <div className="space-y-5">
            <div>
              <p className="mb-3 text-xs font-semibold text-slate-600">
                Preferred Employment Type
              </p>

              <div className="grid grid-cols-2 gap-3">
                {employmentTypes.map((type) => (
                  <label
                    key={type}
                    className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-3 text-sm text-slate-700 transition hover:border-peso-500"
                  >
                    <input
                      type="checkbox"
                      checked={preferredTypes.includes(type)}
                      onChange={() => toggleEmploymentType(type)}
                      className="h-4 w-4 accent-peso-700"
                    />

                    {type}
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {inputRows.map((number) => (
                <TextInput
                  key={number}
                  label={`Preferred Occupation ${number}`}
                  value={form.preferredOccupations?.[number - 1] || ""}
                  onChange={(e) =>
                    updateArrayField(
                      "preferredOccupations",
                      number - 1,
                      e.target.value,
                    )
                  }
                  placeholder="Enter preferred occupation"
                />
              ))}
            </div>
          </div>
        </section>

        {/* PREFERRED WORK LOCATION */}
        <section className="min-w-0 rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="mb-5 border-b border-slate-100 pb-3 text-sm font-semibold text-slate-800">
            Preferred Work Location
          </h3>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {/* LOCAL */}
            <div className="min-w-0">
              <label className="mb-4 flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={Boolean(form.preferLocal)}
                  onChange={(e) =>
                    handleLocationToggle(
                      "preferLocal",
                      "preferredLocalLocations",
                      e.target.checked,
                    )
                  }
                  className="h-4 w-4 accent-peso-700"
                />
                Local
                <span className="text-xs font-normal text-slate-500">
                  (Cities / Municipalities)
                </span>
              </label>

              {form.preferLocal && (
                <div className="space-y-4">
                  {inputRows.map((number) => (
                    <TextInput
                      key={number}
                      label={`Location ${number}`}
                      value={form.preferredLocalLocations?.[number - 1] || ""}
                      onChange={(e) =>
                        updateArrayField(
                          "preferredLocalLocations",
                          number - 1,
                          e.target.value,
                        )
                      }
                      placeholder="City / Municipality"
                    />
                  ))}
                </div>
              )}
            </div>

            {/* OVERSEAS */}
            <div className="min-w-0 border-t border-slate-100 pt-5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0 lg:border-l-0 lg:pl-0 lg:pt-5 xl:border-l xl:border-t-0 xl:pl-5 xl:pt-0">
              <label className="mb-4 flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={Boolean(form.preferOverseas)}
                  onChange={(e) =>
                    handleLocationToggle(
                      "preferOverseas",
                      "preferredOverseasLocations",
                      e.target.checked,
                    )
                  }
                  className="h-4 w-4 accent-peso-700"
                />
                Overseas
                <span className="text-xs font-normal text-slate-500">
                  (Countries)
                </span>
              </label>

              {form.preferOverseas && (
                <div className="space-y-4">
                  {inputRows.map((number) => (
                    <TextInput
                      key={number}
                      label={`Country ${number}`}
                      value={
                        form.preferredOverseasLocations?.[number - 1] || ""
                      }
                      onChange={(e) =>
                        updateArrayField(
                          "preferredOverseasLocations",
                          number - 1,
                          e.target.value,
                        )
                      }
                      placeholder="Enter country"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
