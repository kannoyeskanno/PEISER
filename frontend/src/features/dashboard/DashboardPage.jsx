import {
  Users,
  BriefcaseBusiness,
  UserCheck,
  Building2,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const stats = [
  {
    title: "Total Jobseekers",
    value: "2,845",
    change: "+12.5%",
    positive: true,
    description: "Compared to last month",
    icon: Users,
  },
  {
    title: "Program Beneficiaries",
    value: "815",
    change: "+8.2%",
    positive: true,
    description: "Compared to last month",
    icon: BriefcaseBusiness,
  },
  {
    title: "Successful Placements",
    value: "486",
    change: "+15.3%",
    positive: true,
    description: "Compared to last month",
    icon: UserCheck,
  },
  {
    title: "Partner Employers",
    value: "38",
    change: "-2.4%",
    positive: false,
    description: "Compared to last month",
    icon: Building2,
  },
];

const registrationData = [
  { month: "Jan", clients: 120, placements: 45 },
  { month: "Feb", clients: 180, placements: 68 },
  { month: "Mar", clients: 150, placements: 72 },
  { month: "Apr", clients: 220, placements: 95 },
  { month: "May", clients: 190, placements: 84 },
  { month: "Jun", clients: 260, placements: 112 },
  { month: "Jul", clients: 230, placements: 105 },
  { month: "Aug", clients: 310, placements: 135 },
  { month: "Sep", clients: 280, placements: 120 },
  { month: "Oct", clients: 350, placements: 158 },
  { month: "Nov", clients: 320, placements: 145 },
  { month: "Dec", clients: 390, placements: 180 },
];

const programData = [
  { name: "TUPAD", beneficiaries: 320 },
  { name: "SPES", beneficiaries: 185 },
  { name: "DILP", beneficiaries: 125 },
  { name: "GIP", beneficiaries: 95 },
  { name: "SLP", beneficiaries: 90 },
];

const recentClients = [
  {
    name: "Juan Santos Dela Cruz",
    code: "PESO-2026-0001",
    barangay: "Vinzons",
    date: "Nov 28, 2026",
    status: "Unemployed",
  },
  {
    name: "Maria Reyes Santos",
    code: "PESO-2026-0002",
    barangay: "Calangcawan",
    date: "Nov 27, 2026",
    status: "Underemployed",
  },
  {
    name: "Pedro Garcia Reyes",
    code: "PESO-2026-0003",
    barangay: "Sula",
    date: "Nov 26, 2026",
    status: "Employed",
  },
  {
    name: "Ana Lopez Garcia",
    code: "PESO-2026-0004",
    barangay: "Pinagtigasan",
    date: "Nov 25, 2026",
    status: "Unemployed",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-7">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Welcome back! Here's an overview of PESO operations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Reporting period</span>
          <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none">
            <option>Year 2026</option>
            <option>Year 2025</option>
          </select>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-peso-50 text-peso-700">
                  <Icon size={20} />
                </div>

                <button className="text-slate-400 hover:text-slate-600">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {item.title}
              </p>

              <div className="mt-1 flex items-end justify-between gap-2">
                <h2 className="text-2xl font-bold tracking-tight text-slate-800">
                  {item.value}
                </h2>

                <span
                  className={`mb-1 flex items-center gap-0.5 text-xs font-semibold ${
                    item.positive ? "text-emerald-600" : "text-red-500"
                  }`}
                >
                  {item.positive ? (
                    <ArrowUpRight size={14} />
                  ) : (
                    <ArrowDownRight size={14} />
                  )}
                  {item.change}
                </span>
              </div>

              <p className="mt-1 text-[11px] text-slate-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-800">
                Jobseeker Registrations
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Monthly registrations and successful placements
              </p>
            </div>
            <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-500">
              This year
            </button>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={registrationData}>
                <defs>
                  <linearGradient
                    id="clientGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#3b65a0" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b65a0" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#eef2f7"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="clients"
                  name="Jobseekers"
                  stroke="#3b65a0"
                  strokeWidth={2}
                  fill="url(#clientGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="placements"
                  name="Placements"
                  stroke="#16a34a"
                  strokeWidth={2}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 flex justify-center gap-6">
            <span className="flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2 w-2 rounded-full bg-peso-500" />
              Jobseekers
            </span>
            <span className="flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2 w-2 rounded-full bg-green-600" />
              Placements
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-6">
            <h2 className="font-semibold text-slate-800">
              Program Beneficiaries
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Distribution by employment program
            </p>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={programData}
                layout="vertical"
                margin={{ left: 0, right: 15 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#eef2f7"
                />
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  width={45}
                  tick={{ fontSize: 11, fill: "#64748b" }}
                />
                <Tooltip />
                <Bar
                  dataKey="beneficiaries"
                  name="Beneficiaries"
                  fill="#3b65a0"
                  radius={[0, 5, 5, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent registrations */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-slate-800">
              Recent Client Registrations
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Latest jobseekers added to the system
            </p>
          </div>

          <a
            href="/clients"
            className="text-xs font-semibold text-peso-700 hover:text-peso-900"
          >
            View all
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead className="bg-slate-50">
              <tr>
                {[
                  "Client",
                  "Client ID",
                  "Barangay",
                  "Date Registered",
                  "Employment Status",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {recentClients.map((client) => (
                <tr key={client.code} className="hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-700">
                    {client.name}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                    {client.code}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                    {client.barangay}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                    {client.date}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <StatusBadge status={client.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Employed: "bg-green-50 text-green-700",
    Unemployed: "bg-amber-50 text-amber-700",
    Underemployed: "bg-blue-50 text-blue-700",
    "Not in Labor Force": "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${styles[status] || "bg-slate-100 text-slate-600"}`}
    >
      {status}
    </span>
  );
}
