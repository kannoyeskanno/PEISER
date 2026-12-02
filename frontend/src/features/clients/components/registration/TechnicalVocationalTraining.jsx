import { Plus, Trash2 } from "lucide-react";
import { SectionHeading, TextInput } from "./FormComponents";

const createTrainingRecord = () => ({
  course: "",
  trainingHours: "",
  institution: "",
  skillsAcquired: "",
  certificatesReceived: "",
});

export default function TechnicalVocationalTraining({ form, update }) {
  const trainings = form.technicalTrainings || [];

  const addTraining = () => {
    update("technicalTrainings", [...trainings, createTrainingRecord()]);
  };

  const updateTraining = (index, field, value) => {
    update(
      "technicalTrainings",
      trainings.map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ),
    );
  };

  const removeTraining = (index) => {
    update(
      "technicalTrainings",
      trainings.filter((_, i) => i !== index),
    );
  };

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Technical / Vocational and Other Training"
        description="Add the client's technical, vocational, and other training courses, including courses taken as part of college education."
      />

      {trainings.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
          <p className="text-sm font-medium text-slate-600">
            No training records added yet.
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Add a training course or other educational training record.
          </p>
        </div>
      )}

      {trainings.map((item, index) => (
        <section
          key={index}
          className="rounded-xl border border-slate-200 bg-white p-5"
        >
          <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-semibold text-slate-800">
              Training Record {index + 1}
            </h3>

            <button
              type="button"
              onClick={() => removeTraining(index)}
              className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
              aria-label={`Remove training record ${index + 1}`}
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput
              label="Training / Vocational Course"
              value={item.course}
              onChange={(e) => updateTraining(index, "course", e.target.value)}
              placeholder="e.g. Computer Systems Servicing NC II"
            />

            <TextInput
              label="Hours of Training"
              type="number"
              min="0"
              value={item.trainingHours}
              onChange={(e) =>
                updateTraining(index, "trainingHours", e.target.value)
              }
              placeholder="e.g. 280"
            />

            <TextInput
              label="Training Institution"
              value={item.institution}
              onChange={(e) =>
                updateTraining(index, "institution", e.target.value)
              }
              placeholder="Enter institution name"
            />

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                Skills Acquired
              </label>
              <textarea
                value={item.skillsAcquired}
                onChange={(e) =>
                  updateTraining(index, "skillsAcquired", e.target.value)
                }
                rows={3}
                placeholder="Enter skills acquired from this training"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-peso-500 focus:ring-2 focus:ring-peso-500/10"
              />
            </div>

            <div className="sm:col-span-2">
              <TextInput
                label="Certificates Acquired / Received"
                value={item.certificatesReceived || ""}
                onChange={(e) =>
                  updateTraining(index, "certificatesReceived", e.target.value)
                }
                placeholder="e.g. TESDA NC II, NC III, Certificate of Competency"
              />
            </div>
          </div>
        </section>
      ))}

      <button
        type="button"
        onClick={addTraining}
        className="flex items-center gap-2 rounded-lg border border-peso-200 bg-peso-50 px-4 py-2.5 text-xs font-semibold text-peso-700 transition hover:bg-peso-100"
      >
        <Plus size={16} />
        Add Training Record
      </button>
    </div>
  );
}
