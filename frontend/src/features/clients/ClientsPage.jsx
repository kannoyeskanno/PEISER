import { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  UserCheck,
  UserX,
  Download,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import ClientForm from "./components/ClientForm";
import ClientTable from "./components/ClientTable";
import ClientFilters from "./components/ClientFilters";
import { mockClients } from "./data/mockClients";

const PAGE_SIZE = 5;

function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500">{label}</p>
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${color}`}
        >
          <Icon size={18} />
        </div>
      </div>
      <h3 className="mt-3 text-2xl font-bold text-slate-800">{value}</h3>
    </div>
  );
}

function ClientDetails({ client, onClose }) {
  const fullName = [
    client.firstName,
    client.middleName,
    client.lastName,
    client.suffix,
  ]
    .filter(Boolean)
    .join(" ");

  const fields = [
    ["Client Code", client.clientCode],
    ["Full Name", fullName],
    ["Birthdate", client.birthdate],
    ["Sex", client.sex],
    ["Contact Number", client.contactNumber],
    ["Barangay", client.barangay],
    ["Municipality", client.municipality],
    ["Education", client.education],
    ["Employment Status", client.employmentStatus],
    ["Date Registered", client.registeredAt],
  ];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4">
      <div className="w-full max-w-xl overflow-hidden rounded-xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="text-base font-bold text-slate-800">
              Client Profile
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Master record information
            </p>
          </div>
          <button onClick={onClose} aria-label="Close details">
            <X size={20} className="text-slate-400" />
          </button>
        </div>

        <div className="grid gap-5 p-6 sm:grid-cols-2">
          {fields.map(([label, value]) => (
            <div key={label}>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {label}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {value || "—"}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-end border-t border-slate-100 bg-slate-50 p-4">
          <button
            onClick={onClose}
            className="rounded-lg bg-peso-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-peso-900"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ClientsPage() {
  const [clients, setClients] = useState(mockClients);

  const [search, setSearch] = useState("");
  const [barangay, setBarangay] = useState("");
  const [employmentStatus, setEmploymentStatus] = useState("");

  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [selectedClient, setSelectedClient] = useState(null);

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const fullName = [
        client.firstName,
        client.middleName,
        client.lastName,
        client.suffix,
      ]
        .filter(Boolean)
        .join(" ");

      const searchMatch = [
        fullName,
        client.clientCode,
        client.contactNumber,
      ].some((value) => value.toLowerCase().includes(search.toLowerCase()));

      const barangayMatch = !barangay || client.barangay === barangay;

      const employmentMatch =
        !employmentStatus || client.employmentStatus === employmentStatus;

      return searchMatch && barangayMatch && employmentMatch;
    });
  }, [clients, search, barangay, employmentStatus]);

  const totalPages = Math.max(1, Math.ceil(filteredClients.length / PAGE_SIZE));

  const paginatedClients = filteredClients.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const stats = [
    {
      label: "Total Registered Clients",
      value: clients.length,
      icon: Users,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Employed",
      value: clients.filter((c) => c.employmentStatus === "Employed").length,
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Unemployed",
      value: clients.filter((c) => c.employmentStatus === "Unemployed").length,
      icon: UserX,
      color: "bg-amber-50 text-amber-700",
    },
    {
      label: "Other Employment Status",
      value: clients.filter((c) =>
        ["Underemployed", "Not in Labor Force"].includes(c.employmentStatus),
      ).length,
      icon: Users,
      color: "bg-purple-50 text-purple-700",
    },
  ];

  const openCreateForm = () => {
    setEditingClient(null);
    setShowForm(true);
  };

  const handleSaveClient = (formData) => {
    if (editingClient) {
      setClients((prev) =>
        prev.map((client) =>
          client.id === editingClient.id ? { ...client, ...formData } : client,
        ),
      );
    } else {
      const year = new Date().getFullYear();

      const newClient = {
        ...formData,
        id: crypto.randomUUID(),
        clientCode: `PESO-${year}-${String(clients.length + 1).padStart(4, "0")}`,
        municipality: "Vinzons",
        registeredAt: new Date().toISOString().slice(0, 10),
      };

      setClients((prev) => [newClient, ...prev]);
    }

    setShowForm(false);
    setEditingClient(null);
    setPage(1);
  };

  const handleEdit = (client) => {
    setEditingClient(client);
    setShowForm(true);
  };

  const handleDelete = (client) => {
    const confirmed = window.confirm(
      `Are you sure you want to remove ${client.firstName} ${client.lastName} from this demonstration list?`,
    );

    if (!confirmed) return;

    setClients((prev) => prev.filter((item) => item.id !== client.id));
  };

  const resetFilters = () => {
    setSearch("");
    setBarangay("");
    setEmploymentStatus("");
    setPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Client Code",
      "First Name",
      "Middle Name",
      "Last Name",
      "Birthdate",
      "Sex",
      "Contact Number",
      "Barangay",
      "Education",
      "Employment Status",
    ];

    const rows = filteredClients.map((client) => [
      client.clientCode,
      client.firstName,
      client.middleName || "",
      client.lastName,
      client.birthdate,
      client.sex,
      client.contactNumber,
      client.barangay,
      client.education,
      client.employmentStatus,
    ]);

    const escapeCSV = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csv = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "peso-client-masterlist.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium text-slate-400">
            Client Management / Masterlist
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-800">
            Client Profiling
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage and maintain registered PESO client records.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            <Download size={15} />
            Export CSV
          </button>

          <button
            onClick={openCreateForm}
            className="flex items-center gap-2 rounded-lg bg-peso-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-peso-900"
          >
            <UserPlus size={16} />
            Register Client
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} {...item} />
        ))}
      </div>

      {/* Masterlist */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              Client Masterlist
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Centralized registry of PESO clients
            </p>
          </div>

          <span className="w-fit rounded-full bg-peso-50 px-3 py-1 text-[11px] font-semibold text-peso-700">
            {filteredClients.length} Records
          </span>
        </div>

        <div className="border-t border-slate-100">
          <ClientFilters
            search={search}
            setSearch={(value) => {
              setSearch(value);
              setPage(1);
            }}
            barangay={barangay}
            setBarangay={(value) => {
              setBarangay(value);
              setPage(1);
            }}
            employmentStatus={employmentStatus}
            setEmploymentStatus={(value) => {
              setEmploymentStatus(value);
              setPage(1);
            }}
            onReset={resetFilters}
          />
        </div>

        <ClientTable
          clients={paginatedClients}
          onView={setSelectedClient}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            Showing{" "}
            {filteredClients.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1} to{" "}
            {Math.min(page * PAGE_SIZE, filteredClients.length)} of{" "}
            {filteredClients.length} records
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="text-xs font-medium text-slate-600">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {showForm && (
        <ClientForm
          onClose={() => setShowForm(false)}
          onSubmit={handleSaveClient}
        />
      )}

      {selectedClient && (
        <ClientDetails
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
        />
      )}
    </div>
  );
}
