import { Hash, MapPin, UserRound, Phone, Mail } from "lucide-react";

import { formatDate, getFullName, getAge } from "./profileUtils";

function StatusBadge({ status }) {
  const normalized = String(status || "").toLowerCase();

  const styles =
    normalized === "employed"
      ? "bg-emerald-400/15 text-emerald-200"
      : normalized === "unemployed"
        ? "bg-amber-400/15 text-amber-200"
        : "bg-white/10 text-slate-200";

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${styles}`}
    >
      {status || "Not specified"}
    </span>
  );
}

function PersonalDetail({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-[9px] font-semibold uppercase tracking-wider text-blue-200/70">
        {label}
      </p>
      <p className="mt-0.5 break-words text-[13px] font-medium leading-snug text-white">
        {value || "—"}
      </p>
    </div>
  );
}

export function ProfileHeader({ client }) {
  const initials =
    `${client.firstName?.[0] || ""}${client.lastName?.[0] || ""}`.toUpperCase();

  const address = client.presentAddress;

  const fullAddress =
    typeof address === "object" && address !== null
      ? [
          address.houseNo,
          address.street,
          address.subdivision,
          address.barangay,
          address.municipality,
          address.province,
        ]
          .filter(Boolean)
          .join(", ")
      : address;

  return (
    <header className="relative overflow-hidden bg-[#172B49] text-white">
      <div className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -right-5 -top-20 h-56 w-56 rounded-full border border-white/10" />

      <div className="relative p-4 sm:p-5 lg:p-6">
        {/* Identity */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="min-w-0">
            <div className="mb-3 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-blue-200">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
              PESO / Client Information System
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-white/20 bg-white/10 text-xl font-bold tracking-wide">
                {initials || <UserRound size={24} />}
              </div>

              <div className="min-w-0">
                <h1 className="break-words text-xl font-bold tracking-tight sm:text-2xl">
                  {getFullName(client)}
                </h1>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-blue-100">
                  <span className="inline-flex items-center gap-1">
                    <Hash size={12} />
                    {client.clientCode || "No client code assigned"}
                  </span>

                  <span className="hidden text-white/30 sm:inline">|</span>

                  <span className="inline-flex items-center gap-1">
                    <MapPin size={12} />
                    {address?.barangay || "Barangay not specified"}
                  </span>
                </div>

                <div className="mt-2">
                  <StatusBadge status={client.employmentStatus} />
                </div>
              </div>
            </div>
          </div>

          {/* Registration dates */}
          <div className="grid grid-cols-2 gap-5 border-t border-white/15 pt-3 lg:min-w-[260px] lg:border-l lg:border-t-0 lg:pl-5 lg:pt-1">
            <PersonalDetail
              label="Date Registered"
              value={formatDate(client.createdAt)}
            />
            <PersonalDetail
              label="Last Modified"
              value={formatDate(client.updatedAt)}
            />
          </div>
        </div>

        {/* Personal Information */}
        <div className="mt-5 border-t border-white/15 pt-4">
          <div className="mb-3 flex items-center gap-2">
            <UserRound size={14} className="text-blue-300" />
            <h2 className="text-[10px] font-bold uppercase tracking-[0.15em] text-blue-100">
              Personal Information
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
            <PersonalDetail
              label="Date of Birth"
              value={formatDate(client.birthdate)}
            />
            <PersonalDetail label="Age" value={getAge(client.birthdate)} />
            <PersonalDetail label="Sex" value={client.sex} />
            <PersonalDetail label="Civil Status" value={client.civilStatus} />
            <PersonalDetail label="Religion" value={client.religion} />
            <PersonalDetail label="Height" value={client.height} />
            <PersonalDetail label="TIN Number" value={client.tinNumber} />
            <PersonalDetail
              label="Disability"
              value={
                Array.isArray(client.disabilities)
                  ? client.disabilities.join(", ")
                  : client.disabilities
              }
            />
            <PersonalDetail
              label="Other Disability"
              value={client.disabilityOther}
            />
          </div>
        </div>

        <div className="mt-5 border-t border-white/15 pt-4">
         

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex min-w-0 items-start gap-2">
              <MapPin size={14} className="mt-0.5 shrink-0 text-blue-300" />
              <PersonalDetail label="Complete Address" value={fullAddress} />
            </div>

            <div className="flex min-w-0 items-start gap-2">
              <Phone size={14} className="mt-0.5 shrink-0 text-blue-300" />
              <PersonalDetail
                label="Contact Number"
                value={client.contactNumber}
              />
            </div>

            <div className="flex min-w-0 items-start gap-2">
              <Mail size={14} className="mt-0.5 shrink-0 text-blue-300" />
              <PersonalDetail label="Email Address" value={client.email} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
