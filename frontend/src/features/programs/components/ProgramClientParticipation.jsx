import {
  ArrowUpRight,
  Building2,
  Calendar,
  Mail,
  MapPin,
  Phone,
  Search,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  formatDate,
  getClientAddress,
  getClientName,
  getTransactions,
} from "../utils/programDetailsHelpers";

export default function ProgramClientParticipation({
  activities = [],
  filteredActivities = [],
  search,
  setSearch,
  selectedYear,
  setSelectedYear,
  availableYears = [],
  yearlySummary = [],
}) {
  const hasUnknownYear = yearlySummary.some((item) => item.year === "Unknown");

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {/* Header and filters */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 lg:flex-row lg:items-center">
        <div>
          <h2 className="text-sm font-bold text-slate-800">
            Clients Who Availed This Program
          </h2>

          <p className="mt-1 text-xs text-slate-400">
            {filteredActivities.length} activity records found
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search client, event, transaction..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-xs outline-none focus:border-[#3B65A0] sm:w-72"
            />
          </div>

          <select
            value={selectedYear}
            onChange={(event) => setSelectedYear(event.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-medium text-slate-600 outline-none focus:border-[#3B65A0]"
          >
            <option value="all">All Years</option>

            {availableYears.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}

            {hasUnknownYear && <option value="Unknown">Unknown Year</option>}
          </select>
        </div>
      </div>

      {filteredActivities.length === 0 ? (
        <div className="px-5 py-14 text-center">
          <Users size={28} className="mx-auto text-slate-300" />

          <p className="mt-3 text-sm font-semibold text-slate-600">
            No client records found
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Client transactions registered under this program will appear here.
          </p>
        </div>
      ) : (
        /* Client participation table */
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1450px] text-left text-xs">
            <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3 font-bold">Client Information</th>

                <th className="px-5 py-3 font-bold">Gender</th>

                <th className="px-5 py-3 font-bold">Contact Information</th>

                <th className="px-5 py-3 font-bold">Program Event</th>

                <th className="px-5 py-3 font-bold">Transaction Type/s</th>

                <th className="px-5 py-3 font-bold">Transaction Date</th>

                <th className="px-5 py-3 font-bold">Placement / Remarks</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredActivities.map((activity) => {
                const client = activity.clientId;
                const transactions = getTransactions(activity);

                return (
                  <tr
                    key={activity._id}
                    className="align-top transition hover:bg-slate-50/70"
                  >
                    {/* Client information */}
                    <td className="px-5 py-4">
                      {client?._id ? (
                        <Link
                          to={`/clients/${client._id}`}
                          className="font-bold text-[#294F85] hover:underline"
                        >
                          {getClientName(client)}
                          <ArrowUpRight size={12} className="ml-1 inline" />
                        </Link>
                      ) : (
                        <p className="font-bold text-slate-700">
                          {getClientName(client)}
                        </p>
                      )}

                      <p className="mt-1 max-w-64 text-[10px] leading-relaxed text-slate-400">
                        <MapPin size={11} className="mr-1 inline" />
                        {getClientAddress(client)}
                      </p>
                    </td>

                    {/* Gender */}
                    <td className="whitespace-nowrap px-5 py-4">
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600">
                        {client?.sex || client?.gender || "—"}
                      </span>
                    </td>

                    {/* Contact information */}
                    <td className="px-5 py-4">
                      <div className="space-y-2">
                        {client?.contactNumber ? (
                          <p className="flex items-center gap-1.5 whitespace-nowrap text-[10px] text-slate-600">
                            <Phone
                              size={12}
                              className="shrink-0 text-slate-400"
                            />
                            {client.contactNumber}
                          </p>
                        ) : (
                          <p className="text-[10px] text-slate-400">
                            No phone number
                          </p>
                        )}

                        {client?.email ? (
                          <p className="flex items-center gap-1.5 text-[10px] text-slate-600">
                            <Mail
                              size={12}
                              className="shrink-0 text-slate-400"
                            />
                            <span className="break-all">{client.email}</span>
                          </p>
                        ) : (
                          <p className="text-[10px] text-slate-400">
                            No email address
                          </p>
                        )}
                      </div>
                    </td>

                    {/* Program event */}
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-700">
                        {activity.eventName || "—"}
                      </p>
                    </td>

                    {/* Transaction types */}
                    <td className="px-5 py-4">
                      <div className="flex max-w-64 flex-wrap gap-1.5">
                        {transactions.length ? (
                          transactions.map((transaction, index) => (
                            <span
                              key={`${activity._id}-${index}`}
                              className="rounded-md border border-blue-100 bg-blue-50 px-2 py-1 text-[10px] font-semibold text-[#294F85]"
                            >
                              {transaction}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </div>
                    </td>

                    {/* Transaction date */}
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-600">
                      <Calendar
                        size={12}
                        className="mr-1.5 inline text-slate-400"
                      />
                      {formatDate(activity.transactionDate)}
                    </td>

                    {/* Placement and remarks */}
                    <td className="max-w-64 px-5 py-4">
                      {activity.remarks && (
                        <p className="leading-relaxed text-slate-600">
                          {activity.remarks}
                        </p>
                      )}

                      {activity.employerName && (
                        <div className="mt-1 space-y-1 text-[10px] text-slate-500">
                          <p className="font-semibold text-slate-700">
                            <Building2 size={11} className="mr-1 inline" />
                            {activity.employerName}
                          </p>

                          <div className="flex flex-wrap items-center gap-1">
                            {activity.position && <p>{activity.position}</p>}

                            {activity.position && activity.employmentType && (
                              <span>|</span>
                            )}

                            {activity.employmentType && (
                              <p>{activity.employmentType}</p>
                            )}
                          </div>

                          {activity.employmentDate && (
                            <p>
                              Employment Date:{" "}
                              {formatDate(activity.employmentDate)}
                            </p>
                          )}
                        </div>
                      )}

                      {!activity.remarks && !activity.employerName && (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer */}
      <div className="border-t border-slate-200 px-5 py-3">
        <p className="text-[11px] text-slate-400">
          Showing {filteredActivities.length} of {activities.length} activity
          records
        </p>
      </div>
    </section>
  );
}
