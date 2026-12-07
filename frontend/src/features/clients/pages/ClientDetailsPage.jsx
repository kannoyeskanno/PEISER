import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardList,
  Clock3,
  FileText,
  LoaderCircle,
  MapPin,
  Pencil,
} from "lucide-react";
import ClientActionsDrawer from "../components/ClientActionsDrawer";
import {
  AddressContactSection,
  EducationSection,
  EmploymentSection,
  LanguageSection,
  PersonalInformationSection,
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

  const handleSaveActions = useCallback(
    async (activityData) => {
      const apiBaseUrl = import.meta.env.VITE_API_URL;

      if (!apiBaseUrl) {
        throw new Error("VITE_API_URL is not configured.");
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
          throw new Error(result.message || "Unable to save client activity.");
        }

        setActionsOpen(false);
        setSuccessModalOpen(true);

        return result.data;
      } finally {
        setSavingActions(false);
      }
    },
    [id],
  );

  useEffect(() => {
    let active = true;

    const fetchClient = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getClientById(id);
        if (active) setClient(data);
      } catch (err) {
        if (active) setError(err.message || "Unable to load client profile.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchClient();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center gap-3 text-sm text-slate-500">
        <LoaderCircle className="animate-spin" size={20} />
        Loading client record...
      </div>
    );
  }

  if (error || !client) {
    return (
      <div className="py-12 text-center">
        <p className="font-semibold text-red-600">
          {error || "Client not found."}
        </p>
        <button
          onClick={() => navigate("/clients")}
          className="mt-4 text-sm font-semibold text-[#294F85] hover:underline"
        >
          Return to client list
        </button>
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-5 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => navigate("/clients")}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#294F85]"
        >
          <ArrowLeft size={16} />
          Client Records
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActionsOpen(true)}
            className="inline-flex items-center gap-2 border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-[#294F85] hover:text-[#294F85]"
          >
            <ClipboardList size={16} />
            Add Transactions
          </button>
          <button
            onClick={() => navigate(`/clients/${id}/edit`)}
            className="inline-flex items-center gap-2 bg-[#294F85] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#203E6B]"
          >
            <Pencil size={15} />
            Edit Client Record
          </button>
        </div>
      </div>
      <ProfileHeader client={client} />
      <main className="overflow-hidden border border-slate-200 bg-white">
        <EmploymentSection client={client} />
        <EducationSection client={client} />
        <LanguageSection client={client} />
        <TrainingCredentialsSection client={client} />
        <WorkExperienceSection client={client} />
        <SkillsSection client={client} />
      </main>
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
      <ClientActionsDrawer
        open={actionsOpen}
        onClose={() => setActionsOpen(false)}
        client={client}
        onSave={handleSaveActions}
        saving={savingActions}
      />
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
