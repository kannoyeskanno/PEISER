import { useMemo } from "react";
import { Users, Mars, Venus, MapPin, UserRound, MapPinned } from "lucide-react";

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${accent}`}
        >
          <Icon size={19} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-slate-800">
            {value.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}

function PanelHeader({ icon: Icon, title, subtitle, trailing }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#294F85]">
          <Icon size={19} strokeWidth={1.8} />
        </div>

        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
          <p className="mt-0.5 text-xs text-slate-400">{subtitle}</p>
        </div>
      </div>

      {trailing}
    </div>
  );
}

export default function ProgramDetailsStats({ activities = [] }) {
  const stats = useMemo(() => {
    const clients = activities
      .map((activity) => activity.clientId)
      .filter((client) => client && typeof client === "object");

    const uniqueClients = [
      ...new Map(
        clients.map((client) => [String(client._id), client]),
      ).values(),
    ];

    const male = uniqueClients.filter(
      (client) => client.sex?.toLowerCase() === "male",
    ).length;

    const female = uniqueClients.filter(
      (client) => client.sex?.toLowerCase() === "female",
    ).length;

    const barangays = {};

    uniqueClients.forEach((client) => {
      const address = client.presentAddress || client.address || {};
      const barangay = typeof address === "object" ? address.barangay : "";

      const name = barangay?.trim() || "Unknown";
      barangays[name] = (barangays[name] || 0) + 1;
    });

    const barangayList = Object.entries(barangays).sort((a, b) => b[1] - a[1]);

    return {
      total: uniqueClients.length,
      male,
      female,
      other: uniqueClients.length - male - female,
      barangayList,
      barangayCount: barangayList.length,
    };
  }, [activities]);

  const malePercentage = stats.total ? (stats.male / stats.total) * 100 : 0;

  const femalePercentage = stats.total ? (stats.female / stats.total) * 100 : 0;

  const otherPercentage = stats.total ? (stats.other / stats.total) * 100 : 0;

  const maxBarangay = Math.max(
    ...stats.barangayList.map(([, count]) => count),
    1,
  );

  return (
    <div className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-2">
      {/* CLIENT OVERVIEW */}
      <section className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5">
        <PanelHeader
          icon={Users}
          title="Client Overview"
          subtitle="Demographic profile of program beneficiaries"
        />

        {/* Total clients */}
        <div className="mt-5 rounded-xl bg-[#f8fafc] p-5">
          <p className="text-xs font-medium text-slate-500">
            Total Unique Clients Served
          </p>

          <div className="mt-2 flex items-end justify-between gap-3">
            <p className="text-4xl font-bold tracking-tight text-slate-800">
              {stats.total.toLocaleString()}
            </p>

            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <UserRound size={14} />
              <span>Beneficiaries</span>
            </div>
          </div>
        </div>

        {/* Gender statistics */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <StatCard
            icon={Mars}
            label="Male"
            value={stats.male}
            accent="bg-sky-50 text-sky-700"
          />

          <StatCard
            icon={Venus}
            label="Female"
            value={stats.female}
            accent="bg-rose-50 text-rose-600"
          />
        </div>

        {/* Gender distribution */}
        <div className="mt-5 border-t border-slate-100 pt-5">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="text-xs font-semibold text-slate-700">
              Gender Distribution
            </h4>
            <span className="text-xs text-slate-400">
              {stats.total.toLocaleString()} clients
            </span>
          </div>

          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="bg-sky-500 transition-all"
              style={{ width: `${malePercentage}%` }}
            />
            <div
              className="bg-rose-400 transition-all"
              style={{ width: `${femalePercentage}%` }}
            />
            <div
              className="bg-slate-300 transition-all"
              style={{ width: `${otherPercentage}%` }}
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-sky-500" />
                <span className="text-xs text-slate-500">Male</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {malePercentage.toFixed(1)}%
              </p>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                <span className="text-xs text-slate-500">Female</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {femalePercentage.toFixed(1)}%
              </p>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-slate-300" />
                <span className="text-xs text-slate-500">Unspecified</span>
              </div>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {otherPercentage.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BARANGAY DISTRIBUTION */}
      <section className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5">
        <PanelHeader
          icon={MapPinned}
          title="Barangay Distribution"
          subtitle="Geographic distribution of program beneficiaries"
          trailing={
            <div className="shrink-0 rounded-lg bg-[#eff6ff] px-3 py-2 text-center">
              <p className="text-lg font-bold leading-none text-[#294F85]">
                {stats.barangayCount}
              </p>
              <p className="mt-1 text-[10px] font-medium text-[#294F85]">
                Barangays
              </p>
            </div>
          }
        />

        <div className="mt-5 flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="text-xs font-medium text-slate-500">Barangay</span>
          <span className="text-xs font-medium text-slate-500">
            Clients Served
          </span>
        </div>

        <div className="mt-2 flex-1 space-y-4">
          {stats.barangayList.length > 0 ? (
            stats.barangayList.map(([barangay, count], index) => {
              const percentage = stats.total ? (count / stats.total) * 100 : 0;

              return (
                <div key={barangay}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="w-5 shrink-0 text-[11px] font-medium tabular-nums text-slate-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="truncate text-sm font-medium text-slate-700">
                        {barangay}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="text-xs text-slate-400">
                        {percentage.toFixed(1)}%
                      </span>
                      <span className="w-8 text-right text-sm font-semibold tabular-nums text-slate-800">
                        {count.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="ml-7 mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#60A5FA]"
                      style={{
                        width: `${(count / maxBarangay) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex min-h-40 items-center justify-center text-sm text-slate-400">
              No barangay data available.
            </div>
          )}
        </div>

        <div className="mt-5 border-t border-slate-100 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500">
              Total clients across listed barangays
            </span>
            <span className="text-sm font-bold text-slate-800">
              {stats.barangayList
                .reduce((total, [, count]) => total + count, 0)
                .toLocaleString()}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
