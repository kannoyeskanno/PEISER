import {
  BriefcaseBusiness,
  LoaderCircle,
  Save,
  X,
} from "lucide-react";
import CustomDropdown from "./CustomDropdown";
import {
  Field,
  inputClass,
  SectionHeading,
} from "./ActionFormPrimitives";

export default function ProgramEventSection({
  programs,
  selectedProgram,
  selectedEvent,
  programOptions,
  eventOptions,
  form,
  updateForm,
  loadingPrograms,
  saving,
  savingEvent,
  showNewEventForm,
  setShowNewEventForm,
  newEvent,
  updateNewEvent,
  handleAddEvent,
  setError,
}) {
  const resetNewEvent = () => {
    updateNewEvent("eventName", "");
    updateNewEvent("eventDate", "");
    updateNewEvent("remarks", "");
  };

  return (
    <section className="space-y-5">
      <SectionHeading
        icon={BriefcaseBusiness}
        title="Program Details"
        description="Select the PESO program and its corresponding event."
      />

      <div className="space-y-5">
        <CustomDropdown
          label="PESO Programs"
          placeholder="Select PESO program"
          required
          disabled={saving || savingEvent}
          loading={loadingPrograms}
          options={programOptions}
          value={
            selectedProgram
              ? {
                  value: selectedProgram._id,
                  label: selectedProgram.shortTitle || selectedProgram.title,
                }
              : null
          }
          onChange={(option) => {
            updateForm("programId", option.value);
            updateForm("eventId", "");
            setShowNewEventForm(false);
            resetNewEvent();
          }}
          emptyMessage="No PESO programs found. Add a program first."
          renderOption={(option) => (
            <>
              <p className="text-sm font-bold text-[#172B49]">
                {option.label}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-500">
                {option.description}
              </p>
            </>
          )}
          renderValue={(option) => (
            <>
              <p className="truncate text-sm font-bold text-[#172B49]">
                {option.label}
              </p>
              <p className="mt-0.5 truncate text-[10px] text-slate-500">
                {selectedProgram?.title}
              </p>
            </>
          )}
        />

        <CustomDropdown
          label="Program Event"
          placeholder={
            !selectedProgram
              ? "Select a PESO program first"
              : "Select program event"
          }
          required
          disabled={saving || savingEvent || !selectedProgram}
          options={eventOptions}
          value={
            selectedEvent
              ? {
                  value: selectedEvent._id,
                  label: selectedEvent.eventName,
                }
              : null
          }
          onChange={(option) => updateForm("eventId", option.value)}
          emptyMessage={
            selectedProgram
              ? "No events available for this program."
              : "Select a PESO program first."
          }
          onAddAction={() => {
            setError("");
            setShowNewEventForm(true);
          }}
          addActionLabel="Add New Event"
          renderOption={(option) => (
            <div>
              <p className="text-sm font-bold text-[#172B49]">
                {option.label}
              </p>
              <p className="mt-1 text-[10px] text-slate-500">
                Event Date: {option.description}
              </p>
            </div>
          )}
          renderValue={(option) => (
            <>
              <p className="truncate text-sm font-bold text-[#172B49]">
                {option.label}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-500">
                {selectedEvent?.eventDate
                  ? new Date(selectedEvent.eventDate).toLocaleDateString(
                      "en-PH",
                      { month: "long", day: "numeric", year: "numeric" },
                    )
                  : ""}
              </p>
            </>
          )}
        />

        {showNewEventForm && selectedProgram && (
          <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#172B49]">
                  Add New Program Event
                </p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Adding an event under{" "}
                  <span className="font-semibold text-[#294F85]">
                    {selectedProgram.shortTitle || selectedProgram.title}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowNewEventForm(false)}
                disabled={savingEvent}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white hover:text-slate-700 disabled:opacity-50"
                aria-label="Close new event form"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-3">
              <Field label="Event Name" required>
                <input
                  type="text"
                  value={newEvent.eventName}
                  onChange={(event) =>
                    updateNewEvent("eventName", event.target.value)
                  }
                  placeholder="Enter event name"
                  className={inputClass}
                  disabled={savingEvent}
                />
              </Field>

              <Field label="Event Date" required>
                <input
                  type="date"
                  value={newEvent.eventDate}
                  onChange={(event) =>
                    updateNewEvent("eventDate", event.target.value)
                  }
                  className={inputClass}
                  disabled={savingEvent}
                />
              </Field>

              <Field label="Remarks">
                <textarea
                  rows={2}
                  value={newEvent.remarks}
                  onChange={(event) =>
                    updateNewEvent("remarks", event.target.value)
                  }
                  placeholder="Optional event remarks"
                  className={inputClass}
                  disabled={savingEvent}
                />
              </Field>
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowNewEventForm(false)}
                disabled={savingEvent}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 transition hover:bg-white disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleAddEvent}
                disabled={savingEvent}
                className="inline-flex items-center gap-2 rounded-lg bg-[#294F85] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#203E6B] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {savingEvent ? (
                  <LoaderCircle size={13} className="animate-spin" />
                ) : (
                  <Save size={13} />
                )}
                {savingEvent ? "Saving Event..." : "Save Event"}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}