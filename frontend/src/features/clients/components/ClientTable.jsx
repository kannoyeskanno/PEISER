import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, Pencil, Trash2, ClipboardList } from "lucide-react";
import EmptyState from "../../../components/common/EmptyState";
import ConfirmModal from "../../../components/common/ConfirmModal";
import ClientActionsDrawer from "../components/ClientActionsDrawer";

function StatusBadge({ status }) {
  const styles = {
    EMPLOYED: "bg-emerald-50 text-emerald-700",
    UNEMPLOYED: "bg-amber-50 text-amber-700",
    UNDEREMPLOYED: "bg-blue-50 text-blue-700",
    "NOT IN LABOR FORCE": "bg-slate-100 text-slate-600",
  };

  const normalizedStatus = status?.toUpperCase() || "";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${
        styles[normalizedStatus] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status || "—"}
    </span>
  );
}

function formatDate(date) {
  if (!date) return "—";

  const [year, month, day] = String(date).split("-");

  if (year && month && day) {
    return new Date(
      Number(year),
      Number(month) - 1,
      Number(day),
    ).toLocaleDateString("en-PH", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return parsedDate.toLocaleDateString("en-PH", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getFullAddress(client) {
  const address = client.presentAddress || {};

  return (
    [
      address.houseNo,
      address.street,
      address.barangay,
      address.municipality,
      address.province,
    ]
      .filter(Boolean)
      .join(", ") || "—"
  );
}

function getDisability(client) {
  const disabilities = Array.isArray(client.disabilities)
    ? client.disabilities
    : [];

  const values = [...disabilities, client.disabilityOther].filter(Boolean);

  return values.length ? values.join(", ") : "None";
}

function getEducation(client) {
  const education = client.educationBackground || {};

  const levels = [
    education.graduateStudies,
    education.tertiary,
    education.secondary,
    education.elementary,
  ];

  const latestEducation = levels.find(
    (level) => level?.school || level?.course || level?.strand,
  );

  return (
    latestEducation?.course ||
    latestEducation?.strand ||
    latestEducation?.school ||
    "—"
  );
}

function getEmploymentSubcategory(client) {
  return (
    client.employmentSubOther ||
    client.selfEmploymentType ||
    client.employmentOther ||
    client.employmentCategory ||
    "—"
  );
}

export default function ClientTable({ clients = [], onEdit, onDelete }) {
  const navigate = useNavigate();

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [actionsOpen, setActionsOpen] = useState(false);
  const [selectedActionClient, setSelectedActionClient] = useState(null);
  const [savingActions, setSavingActions] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  const openClient = (client) => {
    const clientId = client._id || client.id;

    if (clientId) {
      navigate(`/clients/${clientId}`);
    }
  };

  const openDeleteModal = (client) => {
    setSelectedClient(client);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    if (deleting) return;

    setDeleteModalOpen(false);
    setSelectedClient(null);
  };

  const confirmDelete = async () => {
    if (!selectedClient || !onDelete) return;

    try {
      setDeleting(true);

      await onDelete(selectedClient);

      setDeleteModalOpen(false);
      setSelectedClient(null);
    } catch (error) {
      window.alert(error.message || "Unable to delete client.");
    } finally {
      setDeleting(false);
    }
  };
  const openActionsDrawer = (client) => {
    setSelectedActionClient(client);
    setActionsOpen(true);
  };

  const closeActionsDrawer = () => {
    if (savingActions) return;

    setActionsOpen(false);
    setSelectedActionClient(null);
  };

  const handleSaveActions = async (activityData) => {
    const apiBaseUrl = import.meta.env.VITE_API_URL;

    if (!apiBaseUrl) {
      throw new Error("VITE_API_URL is not configured.");
    }

    if (!selectedActionClient?._id) {
      throw new Error("Client record not found.");
    }

    setSavingActions(true);

    try {
      const response = await fetch(
        `${apiBaseUrl}/clients/${selectedActionClient._id}/activities`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(activityData),
        },
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || "Unable to save client activity.");
      }

      setActionsOpen(false);
      setSelectedActionClient(null);
      setSuccessModalOpen(true);

      return result.data;
    } finally {
      setSavingActions(false);
    }
  };

  const selectedClientName = selectedClient
    ? [
        selectedClient.firstName,
        selectedClient.middleName,
        selectedClient.lastName,
        selectedClient.suffix,
      ]
        .filter(Boolean)
        .join(" ")
    : "";

  if (!clients.length) {
    return (
      <EmptyState
        title="No client records found"
        description="There are currently no registered clients. New client records will appear here once added."
      />
    );
  }

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1250px] text-left">
          <thead className="border-y border-slate-100 bg-slate-50">
            <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <th className="px-5 py-3.5">Client Information</th>
              <th className="px-5 py-3.5">Complete Address</th>
              <th className="px-5 py-3.5">Disability</th>
              <th className="px-5 py-3.5">Contact Information</th>
              <th className="px-5 py-3.5">Education</th>
              <th className="px-5 py-3.5">Employment</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {clients.map((client) => {
              const fullName = [
                client.firstName,
                client.middleName,
                client.lastName,
                client.suffix,
              ]
                .filter(Boolean)
                .join(" ");

              const clientId = client._id || client.id;

              return (
                <tr
                  key={clientId}
                  onClick={() => openClient(client)}
                  title="View client profile"
                  className="cursor-pointer transition-colors hover:bg-slate-50"
                >
                  {/* CLIENT INFORMATION */}
                  <td className="min-w-[210px] px-5 py-4 align-top">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-peso-50 text-xs font-bold text-peso-700">
                        {client.firstName?.charAt(0) || ""}
                        {client.lastName?.charAt(0) || ""}
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-700">
                          {fullName || "—"}
                        </p>

                        <p className="mt-1 text-[11px] font-semibold text-peso-700">
                          {client.clientCode || "—"}
                        </p>

                        <p className="mt-1 text-[11px] text-slate-500">
                          {client.sex || "—"}
                        </p>

                        <p className="mt-1 text-[11px] text-slate-400">
                          {formatDate(client.birthdate)}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* ADDRESS */}
                  <td className="max-w-[220px] px-5 py-4 align-top">
                    <p className="whitespace-normal text-xs leading-relaxed text-slate-600">
                      {getFullAddress(client)}
                    </p>
                  </td>

                  {/* DISABILITY */}
                  <td className="max-w-[180px] px-5 py-4 align-top">
                    <p className="whitespace-normal text-xs leading-relaxed text-slate-600">
                      {getDisability(client)}
                    </p>
                  </td>

                  {/* CONTACT INFORMATION */}
                  <td className="min-w-[170px] px-5 py-4 align-top">
                    <p className="text-xs text-slate-600">
                      {client.contactNumber || "—"}
                    </p>

                    {client.email && (
                      <p className="mt-1 break-all text-[11px] text-slate-400">
                        {client.email}
                      </p>
                    )}
                  </td>

                  {/* EDUCATION */}
                  <td className="max-w-[180px] px-5 py-4 align-top">
                    <p className="whitespace-normal text-xs leading-relaxed text-slate-600">
                      {getEducation(client)}
                    </p>
                  </td>

                  {/* EMPLOYMENT */}
                  <td className="min-w-[160px] px-5 py-4 align-top">
                    <StatusBadge status={client.employmentStatus} />

                    <p className="mt-2 whitespace-normal text-[11px] leading-relaxed text-slate-500">
                      {getEmploymentSubcategory(client)}
                    </p>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-5 py-4 align-top">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          openActionsDrawer(client);
                        }}
                        title="Add transaction"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-peso-200 px-2.5 py-1.5 text-xs font-medium text-peso-700 transition hover:border-peso-300 hover:bg-peso-50 hover:text-peso-900"
                      >
                        <ClipboardList size={14} />
                        <span>Add Transaction</span>
                      </button>

                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          openClient(client);
                        }}
                        title="View client"
                        className="rounded-md p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye size={16} />
                      </button>

                      {/* Edit */}
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          onEdit?.(client);
                        }}
                        title="Edit client"
                        className="rounded-md p-2 text-slate-400 transition hover:bg-amber-50 hover:text-amber-700"
                      >
                        <Pencil size={15} />
                      </button>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          openDeleteModal(client);
                        }}
                        title="Delete client"
                        className="rounded-md p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        open={deleteModalOpen}
        title="Delete Client Record"
        message="Are you sure you want to permanently delete this client record? This action cannot be undone."
        itemName={
          selectedClientName
            ? `${selectedClientName}${
                selectedClient?.clientCode
                  ? ` (${selectedClient.clientCode})`
                  : ""
              }`
            : ""
        }
        confirmText="Delete Client"
        cancelText="Keep Record"
        onConfirm={confirmDelete}
        onClose={closeDeleteModal}
        loading={deleting}
        variant="danger"
      />
      {/* Client Actions Drawer */}
      <ClientActionsDrawer
        open={actionsOpen}
        onClose={closeActionsDrawer}
        client={selectedActionClient}
        onSave={handleSaveActions}
        saving={savingActions}
      />

      {/* Success Confirmation */}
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
    </>
  );
}
