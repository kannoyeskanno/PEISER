import { SectionHeading, TextInput } from "./FormComponents";

const skillOptions = [
  "AUTO MECHANIC",
  "ELECTRICIAN",
  "PHOTOGRAPHY",
  "BEAUTICIAN",
  "EMBROIDERY",
  "PLUMBING",
  "CARPENTRY WORK",
  "GARDENING",
  "SEWING DRESSES",
  "COMPUTER LITERATE",
  "MASONRY",
  "STENOGRAPHY",
  "DOMESTIC CHORES",
  "PAINTER/ARTIST",
  "TAILORING",
  "DRIVER",
  "PAINTING JOBS",
  "OTHERS",
];

export default function OtherSkills({ form, update }) {
  const selectedSkills = form.otherSkills || [];
  const hasOthers = selectedSkills.includes("Others");

  const toggleSkill = (skill) => {
    const updated = selectedSkills.includes(skill)
      ? selectedSkills.filter((item) => item !== skill)
      : [...selectedSkills, skill];

    update("otherSkills", updated);

    if (skill === "Others" && selectedSkills.includes("Others")) {
      update("otherSkillsSpecify", "");
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Other Skills Acquired Without Certificate"
        description="Select the client's additional skills acquired through experience, practice, or informal learning without formal certification."
      />

      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Skills Checklist
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Select all skills applicable to the client.
            </p>
          </div>

          <span className="text-xs font-medium text-slate-500">
            {selectedSkills.length} selected
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skillOptions.map((skill) => (
            <label
              key={skill}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border p-3 text-sm transition ${
                selectedSkills.includes(skill)
                  ? "border-peso-700 bg-peso-50 text-peso-900"
                  : "border-slate-200 text-slate-700 hover:border-peso-400"
              }`}
            >
              <input
                type="checkbox"
                checked={selectedSkills.includes(skill)}
                onChange={() => toggleSkill(skill)}
                className="h-4 w-4 accent-peso-700"
              />
              {skill}
            </label>
          ))}
        </div>

        {hasOthers && (
          <div className="mt-5 border-t border-slate-100 pt-5">
            <TextInput
              label="Specify Other Skills"
              value={form.otherSkillsSpecify || ""}
              onChange={(e) => update("otherSkillsSpecify", e.target.value)}
              placeholder="Enter other skills acquired"
            />
          </div>
        )}
      </section>
    </div>
  );
}
