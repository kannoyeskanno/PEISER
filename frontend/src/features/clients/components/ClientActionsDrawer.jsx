import { useCallback, useEffect, useState } from "react";
import { LoaderCircle, Save } from "lucide-react";

import ClientActionHeader from "./actions/ClientActionHeader";
import ProgramEventSection from "./actions/ProgramEventSection";
import TransactionSection from "./actions/TransactionSection";
import PlacementDetails from "./actions/PlacementDetails";

import {
  DEFAULT_TRANSACTIONS,
  INITIAL_FORM,
  INITIAL_NEW_EVENT,
  PLACEMENT_TRANSACTION,
} from "./actions/clientActionConstants";

const API_URL = import.meta.env.VITE_API_URL;

const getCurrentDate = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const createInitialForm = () => ({
  ...INITIAL_FORM,
  transactionDate: getCurrentDate(),
  remarks: "",
});

export default function ClientActionsDrawer({ open, onClose, client, onSave }) {
  const [programs, setPrograms] = useState([]);
  const [loadingPrograms, setLoadingPrograms] = useState(false);

  const [form, setForm] = useState(createInitialForm);

  const [customTransactions, setCustomTransactions] = useState([]);
  const [loadingTransactions, setLoadingTransactions] = useState(false);

  const [showNewTransactionForm, setShowNewTransactionForm] = useState(false);
  const [newTransactionName, setNewTransactionName] = useState("");

  const [showNewEventForm, setShowNewEventForm] = useState(false);
  const [savingEvent, setSavingEvent] = useState(false);
  const [newEvent, setNewEvent] = useState(INITIAL_NEW_EVENT);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isPlacement = form.transaction === PLACEMENT_TRANSACTION;

  // --------------------------------------------------
  // FORM HELPERS
  // --------------------------------------------------

  const updateForm = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const updateNewEvent = (field, value) => {
    setNewEvent((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const resetPlacementFields = () => {
    setForm((previous) => ({
      ...previous,
      peisRegistrationStatus: "",
      employerName: "",
      employerAddress: "",
      position: "",
      employmentType: "",
      employmentDate: "",
    }));
  };

  // --------------------------------------------------
  // FETCH PROGRAMS
  // --------------------------------------------------

  const fetchPrograms = useCallback(async () => {
    try {
      setLoadingPrograms(true);

      const response = await fetch(`${API_URL}/programs`, {
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load PESO programs.");
      }

      const updatedPrograms = Array.isArray(result)
        ? result
        : result.programs || result.data || [];

      setPrograms(updatedPrograms);

      return updatedPrograms;
    } catch (err) {
      setError(err.message || "Unable to load PESO programs.");
      return [];
    } finally {
      setLoadingPrograms(false);
    }
  }, []);

  // --------------------------------------------------
  // FETCH CUSTOM TRANSACTIONS FROM MONGODB
  // --------------------------------------------------

  const fetchTransactions = useCallback(async () => {
    try {
      setLoadingTransactions(true);

      const response = await fetch(`${API_URL}/transactions`, {
        method: "GET",
        credentials: "include",
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to load custom transactions.",
        );
      }

      // Supports:
      // { success: true, transactions: [...] }
      // { transactions: [...] }
      // { data: [...] }
      // [...]

      const transactionList = Array.isArray(result)
        ? result
        : result.transactions || result.data || [];

      const normalizedTransactions = transactionList
        .map((transaction) =>
          typeof transaction === "string"
            ? transaction.trim()
            : transaction?.name?.trim(),
        )
        .filter(Boolean);

      setCustomTransactions(normalizedTransactions);

      return normalizedTransactions;
    } catch (err) {
      console.error("Fetch transactions error:", err);

      setError(err.message || "Unable to load custom transactions.");

      return [];
    } finally {
      setLoadingTransactions(false);
    }
  }, []);

  // --------------------------------------------------
  // INITIALIZE DRAWER
  // --------------------------------------------------

  useEffect(() => {
    if (!open) return;

    setForm(createInitialForm());
    setCustomTransactions([]);

    setShowNewTransactionForm(false);
    setNewTransactionName("");

    setShowNewEventForm(false);
    setNewEvent({ ...INITIAL_NEW_EVENT });

    setError("");

    fetchPrograms();
    fetchTransactions();
  }, [open, client?._id, fetchPrograms, fetchTransactions]);

  // --------------------------------------------------
  // ESCAPE KEY AND BODY SCROLL
  // --------------------------------------------------

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event) => {
      if (
        event.key === "Escape" &&
        !saving &&
        !savingEvent &&
        !showNewEventForm &&
        !showNewTransactionForm
      ) {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [
    open,
    onClose,
    saving,
    savingEvent,
    showNewEventForm,
    showNewTransactionForm,
  ]);

  // --------------------------------------------------
  // SELECTED PROGRAM AND EVENT
  // --------------------------------------------------

  const selectedProgram = programs.find(
    (program) => program._id === form.programId,
  );

  const selectedEvent = selectedProgram?.events?.find(
    (event) => event._id === form.eventId,
  );

  const programOptions = programs.map((program) => ({
    value: program._id,
    label: program.shortTitle || program.title,
    description: program.title,
  }));

  const eventOptions = (selectedProgram?.events || []).map((event) => ({
    value: event._id,
    label: event.eventName,
    description: event.eventDate
      ? new Date(event.eventDate).toLocaleDateString("en-PH", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      : "Not available",
  }));

  // --------------------------------------------------
  // TRANSACTION DROPDOWN OPTIONS
  // DEFAULT + CUSTOM FROM MONGODB
  // --------------------------------------------------

  const transactionOptions = [...DEFAULT_TRANSACTIONS, ...customTransactions]
    .filter(
      (transaction, index, array) =>
        array.findIndex(
          (item) => item.toLowerCase() === transaction.toLowerCase(),
        ) === index,
    )
    .map((transaction) => ({
      value: transaction,
      label: transaction,
    }));

  // --------------------------------------------------
  // ADD PROGRAM EVENT
  // --------------------------------------------------

  const handleAddEvent = async () => {
    if (!selectedProgram?._id) {
      setError("Please select a PESO program first.");
      return;
    }

    const eventName = newEvent.eventName.trim();
    const eventDate = newEvent.eventDate;

    if (!eventName) {
      setError("Please enter the event name.");
      return;
    }

    if (!eventDate) {
      setError("Please select the event date.");
      return;
    }

    try {
      setSavingEvent(true);
      setError("");

      const response = await fetch(
        `${API_URL}/programs/${selectedProgram._id}/events`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            eventName,
            eventDate,
            remarks: newEvent.remarks.trim(),
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to add program event.");
      }

      const updatedPrograms = await fetchPrograms();

      const refreshedProgram = updatedPrograms.find(
        (program) => program._id === selectedProgram._id,
      );

      const returnedEvent =
        result.event ||
        result.data?.event ||
        (result._id && result.eventName ? result : null);

      const createdEvent =
        refreshedProgram?.events?.find(
          (event) => event._id === returnedEvent?._id,
        ) ||
        refreshedProgram?.events?.find(
          (event) =>
            event.eventName?.toLowerCase() === eventName.toLowerCase() &&
            new Date(event.eventDate).toDateString() ===
              new Date(eventDate).toDateString(),
        );

      if (createdEvent) {
        updateForm("eventId", createdEvent._id);
      } else {
        setError(
          "Event was saved, but could not be selected automatically. Please select it from the dropdown.",
        );
      }

      setNewEvent({ ...INITIAL_NEW_EVENT });
      setShowNewEventForm(false);
    } catch (err) {
      setError(err.message || "Unable to add program event.");
    } finally {
      setSavingEvent(false);
    }
  };

  // --------------------------------------------------
  // ADD CUSTOM TRANSACTION TO MONGODB
  // --------------------------------------------------

  const handleAddTransaction = async () => {
    const transactionName = newTransactionName.trim();

    if (!transactionName) {
      setError("Please enter the transaction name.");
      return;
    }

    const existingTransactions = [
      ...DEFAULT_TRANSACTIONS,
      ...customTransactions,
    ];

    const alreadyExists = existingTransactions.some(
      (transaction) =>
        transaction.toLowerCase() === transactionName.toLowerCase(),
    );

    if (alreadyExists) {
      setError("This transaction already exists.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const response = await fetch(`${API_URL}/transactions`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: transactionName,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to save the new transaction.",
        );
      }

      // Support common controller response formats.
      const savedTransaction =
        result.transaction || result.data?.transaction || result.data;

      const savedName =
        typeof savedTransaction === "string"
          ? savedTransaction
          : savedTransaction?.name || transactionName;

      // Refresh the list from MongoDB.
      const refreshedTransactions = await fetchTransactions();

      // Keep the new transaction visible even if refreshing fails.
      setCustomTransactions((previous) => {
        const combined = [...refreshedTransactions, ...previous, savedName];

        return combined.filter(
          (transaction, index, array) =>
            array.findIndex(
              (item) => item.toLowerCase() === transaction.toLowerCase(),
            ) === index,
        );
      });

      // Automatically select the newly added transaction.
      updateForm("transaction", savedName);

      setNewTransactionName("");
      setShowNewTransactionForm(false);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to add transaction.");
    } finally {
      setSaving(false);
    }
  };

  // --------------------------------------------------
  // SUBMIT CLIENT ACTION
  // --------------------------------------------------

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.programId) {
      setError("Please select a PESO program.");
      return;
    }

    if (!form.eventId) {
      setError("Please select a program event.");
      return;
    }

    if (!form.transaction) {
      setError("Please select a transaction.");
      return;
    }

    if (!form.transactionDate) {
      setError("Transaction date is required.");
      return;
    }

    if (isPlacement) {
      if (!form.peisRegistrationStatus) {
        setError("Please select the PEIS registration status.");
        return;
      }

      if (!form.employerName.trim()) {
        setError("Please enter the employer name.");
        return;
      }

      if (!form.employerAddress.trim()) {
        setError("Please enter the employer address.");
        return;
      }

      if (!form.position.trim()) {
        setError("Please enter the position.");
        return;
      }

      if (!form.employmentType) {
        setError("Please select the type of employment.");
        return;
      }

      if (!form.employmentDate) {
        setError("Please select the date of employment.");
        return;
      }
    }

    try {
      setSaving(true);

      await onSave({
        clientId: client._id,
        programId: form.programId,
        programTitle: selectedProgram?.title,
        shortTitle: selectedProgram?.shortTitle,
        eventId: form.eventId,
        eventName: selectedEvent?.eventName,
        eventDate: selectedEvent?.eventDate,
        transaction: form.transaction,
        transactionDate: form.transactionDate,
        remarks: form.remarks.trim(),

        ...(isPlacement && {
          peisRegistrationStatus: form.peisRegistrationStatus,
          employerName: form.employerName.trim(),
          employerAddress: form.employerAddress.trim(),
          position: form.position.trim(),
          employmentType: form.employmentType,
          employmentDate: form.employmentDate,
        }),
      });

      onClose();
    } catch (err) {
      setError(err.message || "Unable to register client to program.");
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-slate-950/55 p-3 backdrop-blur-[3px] sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving && !savingEvent) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="client-actions-title"
        className="relative flex h-[calc(100dvh-24px)] max-h-[900px] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/70 bg-white shadow-[0_24px_80px_-20px_rgba(15,23,42,0.4)] sm:h-[calc(100dvh-40px)]"
      >
        <div className="z-10 shrink-0">
          <ClientActionHeader
            client={client}
            onClose={onClose}
            disabled={saving || savingEvent}
          />
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
        >
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-white px-5 py-6 sm:px-8 sm:py-7">
            <div className="mx-auto max-w-3xl space-y-7">
              <ProgramEventSection
                programs={programs}
                selectedProgram={selectedProgram}
                selectedEvent={selectedEvent}
                programOptions={programOptions}
                eventOptions={eventOptions}
                form={form}
                updateForm={updateForm}
                loadingPrograms={loadingPrograms}
                saving={saving}
                savingEvent={savingEvent}
                showNewEventForm={showNewEventForm}
                setShowNewEventForm={setShowNewEventForm}
                newEvent={newEvent}
                updateNewEvent={updateNewEvent}
                handleAddEvent={handleAddEvent}
                setError={setError}
              />

              <div className="border-t border-slate-100" />

              <TransactionSection
                form={form}
                updateForm={updateForm}
                transactionOptions={transactionOptions}
                saving={saving || loadingTransactions}
                showNewTransactionForm={showNewTransactionForm}
                setShowNewTransactionForm={setShowNewTransactionForm}
                newTransactionName={newTransactionName}
                setNewTransactionName={setNewTransactionName}
                handleAddTransaction={handleAddTransaction}
                resetPlacementFields={resetPlacementFields}
                setError={setError}
              />

              {isPlacement && (
                <>
                  <div className="border-t border-slate-100" />

                  <PlacementDetails
                    form={form}
                    updateForm={updateForm}
                    saving={saving}
                  />
                </>
              )}

              <div className="border-t border-slate-100" />

              <section className="space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800">
                    Transaction Information
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Add any additional remarks about this transaction.
                  </p>
                </div>

                <div className="w-full space-y-2">
                  <label className="block text-left text-xs font-semibold text-slate-700">
                    Remarks
                    <span className="ml-1 font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>

                  <textarea
                    value={form.remarks}
                    onChange={(event) =>
                      updateForm("remarks", event.target.value)
                    }
                    disabled={saving}
                    rows={4}
                    placeholder="Enter additional remarks..."
                    className="block w-full resize-none rounded-lg border border-slate-300 bg-white px-4 py-3 text-left text-sm text-slate-800 outline-none transition placeholder:text-left placeholder:text-slate-400 focus:border-peso-500 focus:ring-2 focus:ring-peso-100 disabled:bg-slate-100"
                  />

                  <div className="flex items-center justify-end gap-1.5 pt-2">
                    <span className="text-xs text-slate-400">
                      Transaction Date:
                    </span>

                    <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-500">
                      {form.transactionDate}
                    </span>
                  </div>
                </div>
              </section>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs leading-5 text-red-700"
                >
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Fixed footer */}
          <div className="z-10 flex shrink-0 flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="text-[10px] text-slate-400">
              Review the selected program, event, and transaction before
              registering.
            </p>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                disabled={saving || savingEvent}
                className="rounded-lg px-4 py-2.5 text-xs font-semibold text-slate-500 transition hover:bg-slate-200 hover:text-slate-800 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={
                  saving ||
                  savingEvent ||
                  loadingPrograms ||
                  loadingTransactions ||
                  programs.length === 0
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#294F85] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#203E6B] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <LoaderCircle size={14} className="animate-spin" />
                ) : (
                  <Save size={14} />
                )}

                {saving ? "Registering..." : "Register"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
