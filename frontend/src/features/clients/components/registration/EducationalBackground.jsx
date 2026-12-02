
import { SectionHeading, SelectInput, TextInput } from "./FormComponents";

const educationStatuses = ["GRADUATED", "UNDERGRADUATE"];

const initialLevel = {
  school: "",
  status: "",
  yearGraduated: "",
  levelReached: "",
  lastYearAttended: "",
};

function EducationSection({
  title,
  description,
  data,
  onChange,
  showCourse = false,
  extraFields = null,
}) {
  const isUndergraduate = data.status === "UNDERGRADUATE";
  const isGraduated = data.status === "GRADUATED";

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5 border-b border-slate-100 pb-3">
        <h3 className="text-sm font-semibold uppercase text-slate-800">
          {title}
        </h3>

        {description && (
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput
          label="School / Institution"
          value={data.school || ""}
          onChange={(e) => onChange("school", e.target.value)}
          placeholder="Enter school name"
        />

        {showCourse && (
          <TextInput
            label="Course / Degree"
            value={data.course || ""}
            onChange={(e) => onChange("course", e.target.value)}
            placeholder="Enter course or degree"
          />
        )}

        {extraFields}

        <SelectInput
          label="Educational Status"
          options={educationStatuses}
          value={data.status || ""}
          onChange={(e) => {
            const status = e.target.value;

            onChange({
              status,
              yearGraduated: "",
              levelReached: "",
              lastYearAttended: "",
            });
          }}
        />

        {isGraduated && (
          <TextInput
            label="Year Graduated"
            type="number"
            min="1900"
            max="2100"
            value={data.yearGraduated || ""}
            onChange={(e) => onChange("yearGraduated", e.target.value)}
            placeholder="e.g. 2024"
          />
        )}

        {isUndergraduate && (
          <>
            <TextInput
              label="Level Reached"
              value={data.levelReached || ""}
              onChange={(e) => onChange("levelReached", e.target.value)}
              placeholder="e.g. Grade 6, 2nd Year"
            />

            <TextInput
              label="Year Last Attended"
              type="number"
              min="1900"
              max="2100"
              value={data.lastYearAttended || ""}
              onChange={(e) => onChange("lastYearAttended", e.target.value)}
              placeholder="e.g. 2022"
            />
          </>
        )}
      </div>
    </section>
  );
}

export default function EducationalBackground({ form, update }) {
  const education = form.educationBackground || {};

  const updateLevel = (level, changes) => {
    update("educationBackground", {
      ...education,
      [level]: {
        ...(education[level] || {}),
        ...changes,
      },
    });
  };

  const updateSecondary = (field, value) => {
    updateLevel(
      "secondary",
      typeof field === "object" ? field : { [field]: value },
    );
  };

  const secondaryExtraFields = (
    <>
      <SelectInput
        label="Secondary Curriculum"
        options={["NON-K-12", "K-12"]}
        value={education.secondary?.curriculum || ""}
        onChange={(e) => {
          updateSecondary({
            curriculum: e.target.value,
            strand: "",
            status: "",
            yearGraduated: "",
            levelReached: "",
            lastYearAttended: "",
          });
        }}
      />

      {education.secondary?.curriculum === "K-12" && (
        <TextInput
          label="Senior High School Strand"
          value={education.secondary?.strand || ""}
          onChange={(e) => updateSecondary("strand", e.target.value)}
          placeholder="e.g. STEM, HUMSS, ABM, TVL"
        />
      )}
    </>
  );

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Educational Background"
        description="Provide the client's educational history from elementary to graduate studies."
      />

      {/* CURRENTLY STUDYING */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="mb-3 text-sm font-semibold uppercase text-slate-800">
          Is the client currently studying?
        </h3>

        <div className="flex flex-wrap gap-3">
          {["YES", "NO"].map((option) => {
            const selected = form.currentlyStudying === option;

            return (
              <label
                key={option}
                className={`flex cursor-pointer items-center gap-2 rounded-lg border px-5 py-3 text-sm uppercase transition ${
                  selected
                    ? "border-peso-700 bg-peso-50 font-semibold text-peso-900"
                    : "border-slate-200 text-slate-700 hover:border-peso-400"
                }`}
              >
                <input
                  type="radio"
                  name="currentlyStudying"
                  value={option}
                  checked={selected}
                  onChange={() => update("currentlyStudying", option)}
                  className="h-4 w-4 accent-peso-700"
                />

                {option}
              </label>
            );
          })}
        </div>
      </section>

      {/* ELEMENTARY */}
      <EducationSection
        title="Elementary Education"
        data={education.elementary || initialLevel}
        onChange={(field, value) =>
          updateLevel(
            "elementary",
            typeof field === "object" ? field : { [field]: value },
          )
        }
      />

      {/* SECONDARY */}
      <EducationSection
        title="Secondary Education"
        description="Junior High School / High School"
        data={
          education.secondary || {
            ...initialLevel,
            curriculum: "",
            strand: "",
          }
        }
        onChange={updateSecondary}
        extraFields={secondaryExtraFields}
      />

      {/* TERTIARY */}
      <EducationSection
        title="Tertiary Education"
        description="College / Vocational / Technical Education"
        data={education.tertiary || { ...initialLevel, course: "" }}
        onChange={(field, value) =>
          updateLevel(
            "tertiary",
            typeof field === "object" ? field : { [field]: value },
          )
        }
        showCourse
      />

      {/* GRADUATE STUDIES */}
      <EducationSection
        title="Graduate Studies / Post-Graduate"
        description="Master's Degree, Doctorate, or other postgraduate studies"
        data={
          education.graduateStudies || { ...initialLevel, course: "" }
        }
        onChange={(field, value) =>
          updateLevel(
            "graduateStudies",
            typeof field === "object" ? field : { [field]: value },
          )
        }
        showCourse
      />
    </div>
  );
}
