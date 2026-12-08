import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FileSpreadsheet, LoaderCircle } from "lucide-react";

// Components
import ProgramDetailsHeader from "../components/ProgramDetailsHeader";
import ProgramDetailsStats from "../components/ProgramDetailsStats";
import ProgramEventsSection from "../components/ProgramEventsSection";
import ProgramYearlySummary from "../components/ProgramYearlySummary";
import ProgramClientParticipation from "../components/ProgramClientParticipation";
import {
  ProgramDetailsError,
  ProgramDetailsLoading,
} from "../components/ProgramDetailsState";

// Excel Export
import ExportExcelModal from "../../../components/common/export/ExportExcelModal";
import { programExportColumns } from "../../../components/common/export/programExportColumns";

// Utilities
import { getClientName, getTransactions } from "../utils/programDetailsHelpers";

const API_URL = import.meta.env.VITE_API_URL;

export default function ProgramDetailsPage() {
  const { programId } = useParams();
  const navigate = useNavigate();

  // PROGRAM DATA
  const [program, setProgram] = useState(null);
  const [summary, setSummary] = useState({});
  const [yearlySummary, setYearlySummary] = useState([]);
  const [activities, setActivities] = useState([]);

  // PAGE STATES
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FILTER STATES
  const [search, setSearch] = useState("");
  const [selectedYear, setSelectedYear] = useState("all");

  // EXCEL EXPORT STATES
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportActivities, setExportActivities] = useState([]);
  const [exportLoading, setExportLoading] = useState(false);
  const [exportError, setExportError] = useState("");

  // FETCH PROGRAM DETAILS
  const fetchProgramDetails = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL}/programs/${programId}/activities`,
        { credentials: "include" },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load program details.");
      }

      setProgram(result.program);
      setSummary(result.summary || {});
      setYearlySummary(result.yearlySummary || []);
      setActivities(result.activities || []);
    } catch (err) {
      setError(err.message || "Unable to load program details.");
    } finally {
      setLoading(false);
    }
  }, [programId]);

  useEffect(() => {
    fetchProgramDetails();
  }, [fetchProgramDetails]);

  // FETCH COMPLETE EXPORT DATA
  const handleOpenExport = useCallback(async () => {
    try {
      setExportLoading(true);
      setExportError("");

      const response = await fetch(
        `${API_URL}/programs/${programId}/export-data`,
        { credentials: "include" },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to retrieve export data.");
      }

      setExportActivities(result.activities || []);
      setShowExportModal(true);
    } catch (err) {
      setExportError(err.message || "Unable to retrieve export data.");
    } finally {
      setExportLoading(false);
    }
  }, [programId]);

  // AVAILABLE YEARS
  const availableYears = useMemo(() => {
    return yearlySummary
      .map((item) => item.year)
      .filter((year) => year !== "Unknown");
  }, [yearlySummary]);

  // FILTER CLIENT PARTICIPATION RECORDS
  const filteredActivities = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return activities.filter((activity) => {
      const clientName = getClientName(activity.clientId).toLowerCase();
      const transactions = getTransactions(activity).join(" ").toLowerCase();
      const eventName = (activity.eventName || "").toLowerCase();

      const transactionDate = activity.transactionDate
        ? new Date(activity.transactionDate)
        : null;

      const transactionYear =
        transactionDate && !Number.isNaN(transactionDate.getTime())
          ? String(transactionDate.getFullYear())
          : "Unknown";

      const matchesSearch =
        !keyword ||
        clientName.includes(keyword) ||
        transactions.includes(keyword) ||
        eventName.includes(keyword);

      const matchesYear =
        selectedYear === "all" || transactionYear === selectedYear;

      return matchesSearch && matchesYear;
    });
  }, [activities, search, selectedYear]);

  // LOADING STATE
  if (loading) {
    return <ProgramDetailsLoading />;
  }

  // ERROR STATE
  if (error || !program) {
    return (
      <ProgramDetailsError
        error={error}
        onRetry={fetchProgramDetails}
        onBack={() => navigate("/programs")}
      />
    );
  }

  // PAGE
  return (
    <div className="min-w-0 space-y-6 pb-8">
      {/* PROGRAM HEADER */}
      <ProgramDetailsHeader
        program={program}
        onBack={() => navigate("/programs")}
        onRefresh={fetchProgramDetails}
        onExport={handleOpenExport}
        exportLoading={exportLoading}
      />
      {/* EXPORT ACTION */}
      {/* <div className="flex justify-end">
        <button
          type="button"
          onClick={handleOpenExport}
          disabled={exportLoading}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-peso-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-peso-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {exportLoading ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <FileSpreadsheet size={17} />
          )}

          {exportLoading ? "Preparing Excel..." : "Export Excel"}
        </button>
      </div> */}

      {/* EXPORT ERROR */}
      {exportError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3">
          <p className="text-sm text-red-700">{exportError}</p>
        </div>
      )}

      {/* PROGRAM CONTENT */}
      <ProgramDetailsStats activities={activities} />

      <ProgramEventsSection events={program.events || []} />

      <ProgramYearlySummary yearlySummary={yearlySummary} />

      <ProgramClientParticipation
        activities={activities}
        filteredActivities={filteredActivities}
        search={search}
        setSearch={setSearch}
        selectedYear={selectedYear}
        setSelectedYear={setSelectedYear}
        availableYears={availableYears}
        yearlySummary={yearlySummary}
      />

      {/* EXCEL EXPORT MODAL */}
      <ExportExcelModal
        open={showExportModal}
        onClose={() => setShowExportModal(false)}
        title={`${program.shortTitle} - Client Transaction Report`}
        data={exportActivities}
        filteredData={filteredActivities}
        columns={programExportColumns}
        fileName={`${program.shortTitle}-client-transaction-report`}
        sheetName="Client Transactions"
        allowFilteredExport={true}
      />
    </div>
  );
}
