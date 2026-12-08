import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardList,
  Clock3,
  FileText,
  LoaderCircle,
  Pencil,
} from "lucide-react";

import ClientActionsDrawer from "../components/ClientActionsDrawer";
import ClientTransactionHistory from "../components/profile/ClientTransactionHistory";

import {
  EducationSection,
  EmploymentSection,
  LanguageSection,
  SkillsSection,
  TrainingCredentialsSection,
  WorkExperienceSection,
} from "../components/profile/ProfileSections";

import { ProfileHeader } from "../components/profile/ProfileHeader";
import { getClientById } from "../api/clientApi";
import { formatDate } from "../components/profile/profileUtils";

import ConfirmModal from "../../../components/common/ConfirmModal";

export default function ClientDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [actionsOpen, setActionsOpen] = useState(false);
  const [savingActions, setSavingActions] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  // Refresh transaction history after a successful save
  const [activityRefreshKey, setActivityRefreshKey] = useState(0);

  // Fetch client profile
  useEffect(() => {
    let active = true;

    const fetchClient = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getClientById(id);

        if (active) {
          setClient(data);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load client profile.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchClient();

    return () => {
      active = false;
    };
  }, [id]);

  // Save client transaction
  const handleSaveActions = useCallback(
    async (activityData) => {
      const apiBaseUrl = import.meta.env.VITE_API_URL;

      if (!apiBaseUrl) {
        throw new Error("VITE_API_URL is not configured.");
      }

      if (!id) {
        throw new Error("Client record ID is missing.");
      }

      setSavingActions(true);

      try {
        const response = await fetch(`${apiBaseUrl}/clients/${id}/activities`, {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(activityData),
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(
            result.message || "Unable to save client transaction.",
          );
        }

        // Close drawer and refresh transaction history
        setActionsOpen(false);
        setActivityRefreshKey((current) => current + 1);
        setSuccessModalOpen(true);

        return result.data;
      } finally {
        setSavingActions(false);
      }
    },
    [id],
  );

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center gap-3 text-sm text-slate-500">
        <LoaderCircle className="animate-spin" size={20} />
        Loading client record...
      </div>
    );
  }

  // Error state
  if (error || !client) {
    return (
      <div className="py-12 text-center">
        <p className="font-semibold text-danger">
          {error || "Client not found."}
        </p>

        <button
          type="button"
          onClick={() => navigate("/clients")}
          className="mt-4 text-sm font-semibold text-peso-600 transition hover:text-peso-800 hover:underline"
        >
          Return to client list
        </button>
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-5 pb-8">
      {/* Page Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate("/clients")}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-peso-700"
        >
          <ArrowLeft size={16} />
          Client Records
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActionsOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-peso-200 bg-white px-4 py-2.5 text-sm font-semibold text-peso-700 transition hover:border-peso-400 hover:bg-peso-50"
          >
            <ClipboardList size={16} />
            Add Transaction
          </button>

          <button
            type="button"
            onClick={() => navigate(`/clients/${id}/edit`)}
            className="inline-flex items-center gap-2 rounded-lg bg-peso-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-peso-700"
          >
            <Pencil size={15} />
            Edit Client Record
          </button>
        </div>
      </div>

      {/* Client Personal Information */}
      <ProfileHeader client={client} />

      {/* Client Transaction History */}
      <ClientTransactionHistory
        clientId={client._id}
        refreshKey={activityRefreshKey}
      />

      {/* Other Client Information */}
      <main className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <EmploymentSection client={client} />
        <EducationSection client={client} />
        <LanguageSection client={client} />
        <TrainingCredentialsSection client={client} />
        <WorkExperienceSection client={client} />
        <SkillsSection client={client} />
      </main>

      {/* Record Footer */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs text-slate-400">
        <span className="inline-flex items-center gap-2">
          <FileText size={14} />
          Record ID: {client._id}
        </span>

        <span className="inline-flex items-center gap-2">
          <Clock3 size={14} />
          Updated: {formatDate(client.updatedAt)}
        </span>
      </footer>

      {/* Add Transaction Drawer */}
      <ClientActionsDrawer
        open={actionsOpen}
        onClose={() => {
          if (!savingActions) {
            setActionsOpen(false);
          }
        }}
        client={client}
        onSave={handleSaveActions}
        saving={savingActions}
      />

      {/* Transaction Success Modal */}
      <ConfirmModal
        open={successModalOpen}
        title="Transaction Saved"
        message="The client transaction has been successfully recorded."
        confirmText="Done"
        variant="success"
        showCancel={false}
        onConfirm={() => setSuccessModalOpen(false)}
        onClose={() => setSuccessModalOpen(false)}
      />
    </div>
  );
}
