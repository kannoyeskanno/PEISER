import { Plus, Trash2 } from "lucide-react";
import { SectionHeading } from "./FormComponents";

const standardLanguages = ["English", "Filipino", "Mandarin"];

const proficiencyOptions = ["Speaking", "Reading", "Writing", "Understanding"];

export default function LanguageProficiency({ form, update }) {
  const languages = form.languages || [];

  const selectedLanguages = standardLanguages.filter((language) =>
    languages.some((item) => item.language === language),
  );

  const otherLanguages = languages.filter(
    (item) => !standardLanguages.includes(item.language),
  );

  const hasOthers = form.hasOtherLanguages || false;

  const toggleStandardLanguage = (language) => {
    const exists = languages.some((item) => item.language === language);

    if (exists) {
      update(
        "languages",
        languages.filter((item) => item.language !== language),
      );
    } else {
      update("languages", [
        ...languages,
        {
          language,
          speaking: false,
          reading: false,
          writing: false,
          understanding: false,
        },
      ]);
    }
  };

  const toggleOtherLanguages = (checked) => {
    update("hasOtherLanguages", checked);

    if (!checked) {
      update(
        "languages",
        languages.filter((item) => standardLanguages.includes(item.language)),
      );
    }
  };

  const addLanguage = () => {
    update("languages", [
      ...languages,
      {
        language: "",
        speaking: false,
        reading: false,
        writing: false,
        understanding: false,
      },
    ]);
  };

  const updateLanguage = (index, field, value) => {
    update(
      "languages",
      languages.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    );
  };

  const removeLanguage = (index) => {
    update(
      "languages",
      languages.filter((_, i) => i !== index),
    );
  };

  const toggleProficiency = (language, field) => {
    update(
      "languages",
      languages.map((item) =>
        item.language === language ? { ...item, [field]: !item[field] } : item,
      ),
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Language / Dialect Proficiency"
        description="Select the languages or dialects the client knows and indicate their proficiency."
      />

      {/* STANDARD LANGUAGES */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="mb-1 text-sm font-semibold text-slate-800">
          Languages / Dialects
        </h3>
        <p className="mb-4 text-xs text-slate-500">
          Select all applicable languages or dialects.
        </p>

        <div className="grid gap-3 sm:grid-cols-3">
          {standardLanguages.map((language) => {
            const selected = selectedLanguages.includes(language);

            return (
              <label
                key={language}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-sm font-medium transition ${
                  selected
                    ? "border-peso-700 bg-peso-50 text-peso-900"
                    : "border-slate-200 text-slate-700 hover:border-peso-400"
                }`}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => toggleStandardLanguage(language)}
                  className="h-4 w-4 accent-peso-700"
                />
                {language}
              </label>
            );
          })}
        </div>

        <div className="mt-4 border-t border-slate-100 pt-4">
          <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={hasOthers}
              onChange={(e) => toggleOtherLanguages(e.target.checked)}
              className="h-4 w-4 accent-peso-700"
            />
            Others
          </label>
        </div>
      </section>

      {/* STANDARD LANGUAGE PROFICIENCY */}
      {selectedLanguages.length > 0 && (
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-800">
            Language Proficiency
          </h3>

          {selectedLanguages.map((language) => {
            const item = languages.find((entry) => entry.language === language);

            return (
              <div
                key={language}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h4 className="mb-4 text-sm font-semibold text-peso-800">
                  {language}
                </h4>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {proficiencyOptions.map((option) => {
                    const field = option.toLowerCase();

                    return (
                      <label
                        key={field}
                        className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-3 text-xs text-slate-700 transition hover:border-peso-400"
                      >
                        <input
                          type="checkbox"
                          checked={!!item[field]}
                          onChange={() => toggleProficiency(language, field)}
                          className="h-4 w-4 accent-peso-700"
                        />
                        {option}
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* OTHER LANGUAGES */}
      {hasOthers && (
        <section className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-800">
                Other Languages / Dialects
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Add as many additional languages or dialects as needed.
              </p>
            </div>

            <button
              type="button"
              onClick={addLanguage}
              className="flex shrink-0 items-center gap-2 rounded-lg bg-peso-700 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-peso-900"
            >
              <Plus size={15} />
              Add
            </button>
          </div>

          {otherLanguages.length === 0 && (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white px-4 py-6 text-center">
              <p className="text-xs text-slate-500">
                No additional languages added yet.
              </p>
            </div>
          )}

          {otherLanguages.map((item) => {
            const index = languages.indexOf(item);

            return (
              <div
                key={index}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-slate-700">
                    Other Language / Dialect {otherLanguages.indexOf(item) + 1}
                  </h4>

                  <button
                    type="button"
                    onClick={() => removeLanguage(index)}
                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                    aria-label="Remove language"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                <input
                  value={item.language}
                  onChange={(e) =>
                    updateLanguage(index, "language", e.target.value)
                  }
                  placeholder="Enter language or dialect"
                  className="mb-4 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-peso-500 focus:ring-2 focus:ring-peso-100"
                />

                <p className="mb-3 text-xs font-semibold text-slate-600">
                  Proficiency
                </p>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {proficiencyOptions.map((option) => {
                    const field = option.toLowerCase();

                    return (
                      <label
                        key={field}
                        className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-3 text-xs text-slate-700 transition hover:border-peso-400"
                      >
                        <input
                          type="checkbox"
                          checked={!!item[field]}
                          onChange={() =>
                            updateLanguage(index, field, !item[field])
                          }
                          className="h-4 w-4 accent-peso-700"
                        />
                        {option}
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
