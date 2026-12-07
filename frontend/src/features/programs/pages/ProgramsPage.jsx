import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, BriefcaseBusiness } from "lucide-react";

import ConfirmModal from "../../../components/common/ConfirmModal";

import ProgramModal from "../components/ProgramModal";
import EventModal from "../components/EventModal";
import ProgramDirectory from "../components/ProgramDirectory";
import TransactionDirectory from "../components/TransactionDirectory";

const API_URL = import.meta.env.VITE_API_URL;

export default function ProgramsPage() {
  const [programs, setPrograms] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [eventSaving, setEventSaving] = useState(false);
  const [deletingEvent, setDeletingEvent] = useState(false);
  const [deletingProgram, setDeletingProgram] = useState(false);

  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [programModalOpen, setProgramModalOpen] = useState(false);
  const [eventModalOpen, setEventModalOpen] = useState(false);

  const [selectedProgram, setSelectedProgram] = useState(null);
  const [editingEvent, setEditingEvent] = useState(null);

  const [expandedProgramId, setExpandedProgramId] = useState(null);

  // Event deletion
  const [deleteEventModalOpen, setDeleteEventModalOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState(null);

  // Program deletion
  const [deleteProgramModalOpen, setDeleteProgramModalOpen] = useState(false);
  const [programToDelete, setProgramToDelete] = useState(null);

  // Fetch programs
  const fetchPrograms = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/programs`, {
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load programs.");
      }

      setPrograms(
        Array.isArray(result) ? result : result.programs || result.data || [],
      );
    } catch (err) {
      setError(err.message || "Unable to load programs.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPrograms();
  }, [fetchPrograms]);

  // Add program
  const handleAddProgram = async (programData) => {
    try {
      setSaving(true);

      const response = await fetch(`${API_URL}/programs`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(programData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to add program.");
      }

      await fetchPrograms();
    } finally {
      setSaving(false);
    }
  };

  // Open add event modal
  const openAddEvent = (program) => {
    setSelectedProgram(program);
    setEditingEvent(null);
    setEventModalOpen(true);
  };

  // Open edit event modal
  const openEditEvent = (program, event) => {
    setSelectedProgram(program);
    setEditingEvent(event);
    setEventModalOpen(true);
  };

  // Add or update event
  const handleSaveEvent = async (eventData) => {
    if (!selectedProgram?._id) {
      throw new Error("No program selected.");
    }

    try {
      setEventSaving(true);

      const isEditing = Boolean(editingEvent?._id);

      const url = isEditing
        ? `${API_URL}/programs/${selectedProgram._id}/events/${editingEvent._id}`
        : `${API_URL}/programs/${selectedProgram._id}/events`;

      const response = await fetch(url, {
        method: isEditing ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(eventData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to save event.");
      }

      await fetchPrograms();
    } finally {
      setEventSaving(false);
    }
  };

  // Open event deletion confirmation
  const handleDeleteEvent = (program, event) => {
    setEventToDelete({ program, event });
    setDeleteEventModalOpen(true);
  };

  // Confirm event deletion
  const confirmDeleteEvent = async () => {
    if (!eventToDelete) return;

    try {
      setDeletingEvent(true);

      const { program, event } = eventToDelete;

      const response = await fetch(
        `${API_URL}/programs/${program._id}/events/${event._id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete event.");
      }

      await fetchPrograms();

      setDeleteEventModalOpen(false);
      setEventToDelete(null);
    } catch (err) {
      window.alert(err.message || "Unable to delete event.");
    } finally {
      setDeletingEvent(false);
    }
  };

  // Open program deletion confirmation
  const handleDeleteProgram = (program) => {
    setProgramToDelete(program);
    setDeleteProgramModalOpen(true);
  };

  // Confirm program deletion
  const confirmDeleteProgram = async () => {
    if (!programToDelete?._id) return;

    try {
      setDeletingProgram(true);

      const response = await fetch(
        `${API_URL}/programs/${programToDelete._id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to delete program.");
      }

      setDeleteProgramModalOpen(false);
      setProgramToDelete(null);

      if (expandedProgramId === programToDelete._id) {
        setExpandedProgramId(null);
      }

      await fetchPrograms();
    } catch (err) {
      window.alert(err.message || "Unable to delete program.");
    } finally {
      setDeletingProgram(false);
    }
  };

  // Expand/collapse program events
  const toggleProgram = (programId) => {
    setExpandedProgramId((current) =>
      current === programId ? null : programId,
    );
  };

  // Search programs
  const filteredPrograms = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return programs;

    return programs.filter((program) =>
      [program.title, program.shortTitle]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(keyword)),
    );
  }, [programs, search]);

  return (
    <div className="min-w-0 space-y-6 pb-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#3B65A0]">
            <BriefcaseBusiness size={14} />
            Management
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            PESO Programs
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage and maintain the programs administered by the PESO office.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setProgramModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#294F85] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#203E6B]"
        >
          <Plus size={17} />
          Add Program
        </button>
      </div>

      {/* Program directory */}
      <ProgramDirectory
        programs={programs}
        filteredPrograms={filteredPrograms}
        loading={loading}
        error={error}
        search={search}
        onSearchChange={setSearch}
        onRetry={fetchPrograms}
        onAddProgram={() => setProgramModalOpen(true)}
        expandedProgramId={expandedProgramId}
        onToggleProgram={toggleProgram}
        onAddEvent={openAddEvent}
        onEditEvent={openEditEvent}
        onDeleteEvent={handleDeleteEvent}
        onDeleteProgram={handleDeleteProgram}
      />

      {/* Transaction management - independent of programs */}
      <TransactionDirectory />

      {/* Add program */}
      <ProgramModal
        open={programModalOpen}
        onClose={() => setProgramModalOpen(false)}
        onSave={handleAddProgram}
        saving={saving}
      />

      {/* Add/edit event */}
      <EventModal
        open={eventModalOpen}
        onClose={() => {
          setEventModalOpen(false);
          setEditingEvent(null);
          setSelectedProgram(null);
        }}
        onSave={handleSaveEvent}
        saving={eventSaving}
        event={editingEvent}
        program={selectedProgram}
      />

      {/* Delete event confirmation */}
      <ConfirmModal
        open={deleteEventModalOpen}
        title="Delete Event"
        message="Are you sure you want to delete this event? This action cannot be undone."
        itemName={eventToDelete?.event?.eventName}
        confirmText="Delete Event"
        onClose={() => {
          if (!deletingEvent) {
            setDeleteEventModalOpen(false);
            setEventToDelete(null);
          }
        }}
        onConfirm={confirmDeleteEvent}
        loading={deletingEvent}
        variant="danger"
      />

      {/* Delete program confirmation */}
      <ConfirmModal
        open={deleteProgramModalOpen}
        title="Delete Program"
        message="Are you sure you want to delete this program? All events registered under this program will also be deleted. This action cannot be undone."
        itemName={programToDelete?.title}
        confirmText="Delete Program"
        onClose={() => {
          if (!deletingProgram) {
            setDeleteProgramModalOpen(false);
            setProgramToDelete(null);
          }
        }}
        onConfirm={confirmDeleteProgram}
        loading={deletingProgram}
        variant="danger"
      />
    </div>
  );
}
