import { useCallback, useEffect, useState } from "react";
import {
  Users,
  UserPlus,
  UserCheck,
  UserX,
  Download,
  ChevronLeft,
  ChevronRight,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";

import ClientForm from "./components/ClientForm";
import ClientTable from "./components/ClientTable";
import ClientFilters from "./components/ClientFilters";

import { getClients, getClientStats, deleteClient } from "./api/clientApi";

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
    ["Barangay", client.presentAddress?.barangay],
    ["Municipality", client.presentAddress?.municipality],
    ["Education", client.education],
    ["Employment Status", client.employmentStatus],
    [
      "Date Registered",
      client.createdAt
        ? new Date(client.createdAt).toLocaleDateString()
        : client.registeredAt
          ? new Date(client.registeredAt).toLocaleDateString()
          : "",
    ],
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

          <button type="button" onClick={onClose} aria-label="Close details">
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
            type="button"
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
  const [clients, setClients] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    employed: 0,
    unemployed: 0,
    other: 0,
  });

  const [search, setSearch] = useState("");
  const [barangay, setBarangay] = useState("");
  const [employmentStatus, setEmploymentStatus] = useState("");

  const [page, setPage] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const [showForm, setShowForm] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchClients = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getClients({
        search,
        barangay,
        employmentStatus,
        page: String(page),
        limit: String(PAGE_SIZE),
      });

      setClients(result.data || []);
      setTotalRecords(result.pagination?.totalRecords || 0);
      setTotalPages(result.pagination?.totalPages || 1);
    } catch (err) {
      setError(err.message || "Unable to load clients.");
      setClients([]);
    } finally {
      setLoading(false);
    }
  }, [search, barangay, employmentStatus, page]);

  const fetchStats = useCallback(async () => {
    try {
      const result = await getClientStats();
      setStats(result);
    } catch (err) {
      console.error("Unable to load client statistics:", err);
    }
  }, []);

  useEffect(() => {
    fetchClients();
  }, [fetchClients]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const refreshClients = async () => {
    await Promise.all([fetchClients(), fetchStats()]);
  };

  const openCreateForm = () => {
    setShowForm(true);
  };

  const handleSaveClient = async () => {
    setShowForm(false);
    setPage(1);

    // Fetch the newly registered record and updated statistics.
    await Promise.all([
      getClients({
        search: "",
        barangay: "",
        employmentStatus: "",
        page: "1",
        limit: String(PAGE_SIZE),
      }).then((result) => {
        setClients(result.data || []);
        setTotalRecords(result.pagination?.totalRecords || 0);
        setTotalPages(result.pagination?.totalPages || 1);
      }),
      fetchStats(),
    ]);

    setSearch("");
    setBarangay("");
    setEmploymentStatus("");
  };

  const handleEdit = (client) => {
    // ClientForm currently supports registration only.
    // Edit mode will need to be added to ClientForm separately.
    console.warn("Edit mode is not yet connected.", client);
  };

  const handleDelete = async (client) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${client.firstName} ${client.lastName}?`,
    );

    if (!confirmed) return;

    try {
      await deleteClient(client._id || client.id);

      if (clients.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        await refreshClients();
      }

      await fetchStats();
    } catch (err) {
      window.alert(err.message || "Unable to delete client.");
    }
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

    const rows = clients.map((client) => [
      client.clientCode,
      client.firstName,
      client.middleName || "",
      client.lastName,
      client.birthdate,
      client.sex,
      client.contactNumber,
      client.presentAddress?.barangay || "",
      client.education || "",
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

  const statCards = [
    {
      label: "Total Registered Clients",
      value: stats.total,
      icon: Users,
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Employed",
      value: stats.employed,
      icon: UserCheck,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Unemployed",
      value: stats.unemployed,
      icon: UserX,
      color: "bg-amber-50 text-amber-700",
    },
    {
      label: "Other Employment Status",
      value: stats.other,
      icon: Users,
      color: "bg-purple-50 text-purple-700",
    },
  ];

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
            type="button"
            onClick={exportCSV}
            disabled={clients.length === 0}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Download size={15} />
            Export CSV
          </button>

          <button
            type="button"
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
        {statCards.map((item) => (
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
            {totalRecords} Records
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

        {error && (
          <div className="m-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={17} />
            {error}
            <button
              type="button"
              onClick={fetchClients}
              className="ml-auto font-semibold underline"
            >
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex min-h-48 items-center justify-center gap-2 text-sm text-slate-400">
            <Loader2 size={18} className="animate-spin" />
            Loading clients...
          </div>
        ) : (
          <ClientTable
            clients={clients}
            onView={setSelectedClient}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            Showing {totalRecords === 0 ? 0 : (page - 1) * PAGE_SIZE + 1} to{" "}
            {Math.min(page * PAGE_SIZE, totalRecords)} of {totalRecords} records
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 1 || loading}
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="text-xs font-medium text-slate-600">
              Page {page} of {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages || loading}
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
