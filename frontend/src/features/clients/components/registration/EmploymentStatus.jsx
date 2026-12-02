import { SectionHeading, TextInput } from "./FormComponents";

const employmentStatuses = ["EMPLOYED", "UNEMPLOYED"];

export default function EmploymentStatus({ form, update, employmentData }) {
  const isEmployed = form.employmentStatus === "EMPLOYED";

  // Keep compatibility with the existing employmentData.js keys.
  const employmentDataKey = isEmployed ? "Employed" : "Unemployed";

  const categories =
    employmentData?.[employmentDataKey]?.categories?.map((item) =>
      item.toUpperCase(),
    ) || [];

  const selfEmployedCategories =
    employmentData?.Employed?.subcategories?.["Self-Employed"]?.map((item) =>
      item.toUpperCase(),
    ) || [];

  const hasSelfEmployedSelection =
    isEmployed && form.employmentCategory === "SELF-EMPLOYED";

  const hasOtherSelection = form.employmentCategory === "OTHERS";

  const hasAbroadSelection =
    !isEmployed && form.employmentCategory === "TERMINATED / LAID OFF (ABROAD)";

  const handleStatusChange = (value) => {
    update("employmentStatus", value);
    update("employmentCategory", "");
    update("selfEmploymentType", "");
    update("employmentOther", "");
    update("employmentSubOther", "");
    update("previousEmploymentCountry", "");
  };

  const handleCategoryChange = (value) => {
    update("employmentCategory", value);
    update("selfEmploymentType", "");
    update("employmentOther", "");
    update("employmentSubOther", "");
    update("previousEmploymentCountry", "");
  };

  const radioCard = (selected) =>
    `flex cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm uppercase transition ${
      selected
        ? "border-peso-700 bg-peso-50 text-peso-900 ring-1 ring-peso-700/20"
        : "border-slate-200 bg-white text-slate-700 hover:border-peso-400 hover:bg-slate-50"
    }`;

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Employment Status"
        description="Specify the client's current employment situation."
      />

      {/* EMPLOYMENT STATUS */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4">
          <h3 className="text-sm font-semibold uppercase text-slate-800">
            Current Employment
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Select the client's current employment status.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {employmentStatuses.map((status) => {
            const selected = form.employmentStatus === status;

            return (
              <label key={status} className={radioCard(selected)}>
                <input
                  type="radio"
                  name="employmentStatus"
                  value={status}
                  checked={selected}
                  onChange={() => handleStatusChange(status)}
                  className="h-4 w-4 accent-peso-700"
                />

                <div>
                  <p className="font-semibold">{status}</p>
                  <p className="mt-0.5 text-xs normal-case text-slate-500">
                    {status === "EMPLOYED"
                      ? "Currently has a job or livelihood"
                      : "Currently without employment"}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </section>

      {/* EMPLOYMENT CATEGORY */}
      {form.employmentStatus && (
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold uppercase text-slate-800">
              {isEmployed ? "Employment Category" : "Unemployment Category"}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Select one applicable category.
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {categories.map((category) => {
              const selected = form.employmentCategory === category;

              return (
                <label key={category} className={radioCard(selected)}>
                  <input
                    type="radio"
                    name="employmentCategory"
                    value={category}
                    checked={selected}
                    onChange={() => handleCategoryChange(category)}
                    className="h-4 w-4 shrink-0 accent-peso-700"
                  />
                  <span className="leading-snug">{category}</span>
                </label>
              );
            })}
          </div>
        </section>
      )}

      {/* SELF-EMPLOYMENT TYPE */}
      {hasSelfEmployedSelection && (
        <section className="rounded-xl border border-peso-200 bg-peso-50/40 p-5">
          <div className="mb-4">
            <h3 className="text-sm font-semibold uppercase text-slate-800">
              Type of Self-Employment / Livelihood
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Select one type of livelihood.
            </p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {selfEmployedCategories.map((category) => {
              const selected = form.selfEmploymentType === category;

              return (
                <label key={category} className={radioCard(selected)}>
                  <input
                    type="radio"
                    name="selfEmploymentType"
                    value={category}
                    checked={selected}
                    onChange={() => {
                      update("selfEmploymentType", category);
                      update("employmentSubOther", "");
                    }}
                    className="h-4 w-4 shrink-0 accent-peso-700"
                  />
                  <span>{category}</span>
                </label>
              );
            })}
          </div>

          {form.selfEmploymentType === "OTHERS" && (
            <div className="mt-5 border-t border-peso-200 pt-4">
              <TextInput
                label="Please Specify Livelihood"
                value={form.employmentSubOther || ""}
                onChange={(e) => update("employmentSubOther", e.target.value)}
                placeholder="Specify livelihood"
              />
            </div>
          )}
        </section>
      )}

      {/* CONDITIONAL DETAILS */}
      {(hasOtherSelection || hasAbroadSelection) && (
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase text-slate-800">
            Additional Information
          </h3>

          {hasOtherSelection && (
            <TextInput
              label="Please Specify"
              value={form.employmentOther || ""}
              onChange={(e) => update("employmentOther", e.target.value)}
              placeholder="Specify employment status"
            />
          )}

          {hasAbroadSelection && (
            <TextInput
              label="Country of Previous Employment"
              value={form.previousEmploymentCountry || ""}
              onChange={(e) =>
                update("previousEmploymentCountry", e.target.value)
              }
              placeholder="Enter country"
            />
          )}
        </section>
      )}
    </div>
  );
}
