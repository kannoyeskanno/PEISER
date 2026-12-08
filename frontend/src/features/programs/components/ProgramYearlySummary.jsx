export default function ProgramYearlySummary({ yearlySummary = [] }) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-sm font-bold text-slate-800">
          Yearly Participation Summary
        </h2>

        <p className="mt-1 text-xs text-slate-400">
          Client participation based on transaction date
        </p>
      </div>

      {yearlySummary.length ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3 font-bold">Year</th>
                <th className="px-5 py-3 font-bold">Unique Clients</th>
                <th className="px-5 py-3 font-bold">Activity Records</th>
                <th className="px-5 py-3 font-bold">Transactions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {yearlySummary.map((item) => (
                <tr key={item.year} className="hover:bg-slate-50">
                  <td className="px-5 py-3 font-bold text-[#294F85]">
                    {item.year}
                  </td>

                  <td className="px-5 py-3 text-slate-700">
                    {item.totalClients.toLocaleString()}
                  </td>

                  <td className="px-5 py-3 text-slate-700">
                    {item.totalActivities.toLocaleString()}
                  </td>

                  <td className="px-5 py-3 font-semibold text-slate-800">
                    {item.totalTransactions.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="px-5 py-8 text-center text-xs text-slate-400">
          No yearly participation records available yet.
        </p>
      )}
    </section>
  );
}
