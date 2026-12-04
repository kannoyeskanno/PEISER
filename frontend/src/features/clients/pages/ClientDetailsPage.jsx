import { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  LoaderCircle,
  UserRound,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
  Languages,
  Award,
  CalendarDays,
  Clock3,
  FileText,
  Phone,
  Mail,
  Hash,
  ClipboardList,
} from "lucide-react";
import ClientActionsDrawer from "../components/ClientActionsDrawer";
import { getClientById } from "../api/clientApi";

const DASH = "—";

const formatDate = (value) => {
  if (!value) return DASH;

  // Handle YYYY-MM-DD without timezone shifting.
  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(value))
    ? new Date(`${value}T00:00:00`)
    : new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const getAge = (birthdate) => {
  if (!birthdate) return DASH;

  const birth = new Date(`${birthdate}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return DASH;

  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();

  if (
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
  ) {
    age--;
  }

  return age >= 0 ? `${age} years old` : DASH;
};

const getFullName = (client) =>
  [client.firstName, client.middleName, client.lastName, client.suffix]
    .filter(Boolean)
    .join(" ") || "Unnamed Client";

const getInitials = (client) =>
  `${client.firstName?.[0] || ""}${client.lastName?.[0] || ""}`.toUpperCase();

const displayValue = (value) => {
  if (value === null || value === undefined || value === "") return DASH;
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return value.length ? value.join(", ") : DASH;
  if (typeof value === "object") return DASH;
  return String(value);
};

const getAddressFields = (address) => {
  if (!address || typeof address !== "object") {
    return [{ label: "Complete Address", value: address || DASH }];
  }

  return [
    { label: "House / Building No.", value: address.houseNo },
    { label: "Street", value: address.street },
    { label: "Subdivision", value: address.subdivision },
    { label: "Barangay", value: address.barangay },
    { label: "Municipality / City", value: address.municipality },
    { label: "Province", value: address.province },
    { label: "Region", value: address.region },
    { label: "ZIP Code", value: address.zipCode },
  ];
};

const getEmploymentCategory = (client) =>
  client.employmentSubOther ||
  client.selfEmploymentType ||
  client.employmentOther ||
  client.employmentCategory ||
  DASH;

function StatusBadge({ status }) {
  const normalized = String(status || "").toLowerCase();

  const color =
    normalized === "employed"
      ? "bg-emerald-400/15 text-emerald-200"
      : normalized === "unemployed"
        ? "bg-amber-400/15 text-amber-200"
        : "bg-white/10 text-slate-200";

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${color}`}
    >
      {status || "Not specified"}
    </span>
  );
}

function SectionHeading({ icon: Icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <div className="mt-0.5 text-[#3B65A0]">
        <Icon size={19} strokeWidth={1.8} />
      </div>
      <div>
        <h2 className="text-sm font-bold tracking-wide text-slate-800">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        )}
      </div>
    </div>
  );
}

function DataGrid({ items, columns = 3 }) {
  return (
    <div
      className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3"
      style={{ "--data-columns": columns }}
    >
      {items.map((item, index) => (
        <div key={`${item.label}-${index}`} className="min-w-0">
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {item.label}
          </p>
          <p className="break-words text-sm font-medium leading-relaxed text-slate-700">
            {displayValue(item.value)}
          </p>
        </div>
      ))}
    </div>
  );
}

function TagList({ items }) {
  if (!items?.length) {
    return <p className="text-sm text-slate-400">{DASH}</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <span
          key={index}
          className="border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
        >
          {displayValue(item)}
        </span>
      ))}
    </div>
  );
}

function RecordTable({ items, emptyText = "No records available." }) {
  if (!Array.isArray(items) || items.length === 0) {
    return <p className="text-sm text-slate-400">{emptyText}</p>;
  }

  const getLabel = (key) =>
    key
      .replace(/([A-Z])/g, " $1")
      .replace(/_/g, " ")
      .replace(/^./, (char) => char.toUpperCase());

  const formatRecordValue = (key, value) => {
    if (value === null || value === undefined || value === "") return DASH;

    if (typeof value === "boolean") return value ? "Yes" : "No";

    if (Array.isArray(value)) {
      return value
        .map((entry) =>
          typeof entry === "object" && entry !== null
            ? Object.entries(entry)
                .map(([k, v]) => `${getLabel(k)}: ${displayValue(v)}`)
                .join(" | ")
            : displayValue(entry),
        )
        .join("; ");
    }

    if (typeof value === "object") {
      return (
        Object.entries(value)
          .filter(([k]) => k !== "_id" && k !== "__v")
          .map(([k, v]) => `${getLabel(k)}: ${displayValue(v)}`)
          .join(" | ") || DASH
      );
    }

    if (
      /date|birth|graduat|issued|start|end/i.test(key) &&
      !Number.isNaN(new Date(value).getTime())
    ) {
      return formatDate(value);
    }

    return String(value);
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] border-collapse text-left">
        <thead>
          <tr className="border-y border-slate-200 bg-slate-50">
            <th className="w-12 px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              #
            </th>
            {items.map((item) => (
              <th
                key={item._id || JSON.stringify(item)}
                className="px-4 py-3 text-[10px] font-bold uppercase tracking-wider text-slate-400"
              >
                {typeof item === "string" ? "Details" : "Record Details"}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => {
            const entries =
              typeof item === "object" && item !== null
                ? Object.entries(item).filter(
                    ([key]) => !["_id", "__v"].includes(key),
                  )
                : [["details", item]];

            return (
              <tr
                key={item?._id || index}
                className="border-b border-slate-100 align-top last:border-0"
              >
                <td className="px-4 py-4 text-xs font-semibold text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </td>
                <td colSpan={items.length} className="px-4 py-4">
                  <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                    {entries.map(([key, value]) => (
                      <div key={key} className="min-w-0">
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {getLabel(key)}
                        </p>
                        <p className="break-words text-sm text-slate-700">
                          {formatRecordValue(key, value)}
                        </p>
                      </div>
                    ))}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ProfileSection({ icon, title, description, children }) {
  return (
    <section className="border-b border-slate-200 px-5 py-7 sm:px-8">
      <SectionHeading icon={icon} title={title} description={description} />
      {children}
    </section>
  );
}

export default function ClientDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionsOpen, setActionsOpen] = useState(false);
  const [savingActions, setSavingActions] = useState(false);

  const handleSaveActions = useCallback(
    async (payload) => {
      const apiBaseUrl = import.meta.env.VITE_API_URL;

      if (!apiBaseUrl) {
        throw new Error("VITE_API_URL is not configured.");
      }

      setSavingActions(true);

      try {
        const response = await fetch(`${apiBaseUrl}/clients/${id}/activities`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            event: payload.event,
            services: payload.services,
          }),
        });

        const result = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(
            result.message || "Unable to save this client activity.",
          );
        }

        setActionsOpen(false);
        window.alert("Client activity saved successfully.");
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
        if (active) {
          setError(err.message || "Unable to load client profile.");
        }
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

  const fullName = getFullName(client);
  const addressFields = getAddressFields(client.presentAddress);

  const education = client.educationBackground || {};
  const educationLevels = [
    ["Graduate Studies", education.graduateStudies],
    ["Tertiary", education.tertiary],
    ["Secondary", education.secondary],
    ["Elementary", education.elementary],
  ];

  const educationRecords = educationLevels
    .filter(([, record]) => record && typeof record === "object")
    .map(([level, record]) => ({ ...record, educationLevel: level }));

  const allClientFields = [
    "firstName",
    "middleName",
    "lastName",
    "suffix",
    "birthdate",
    "sex",
    "religion",
    "civilStatus",
    "tinNumber",
    "height",
    "disabilities",
    "disabilityOther",
    "presentAddress",
    "contactNumber",
    "email",
    "employmentStatus",
    "employmentCategory",
    "selfEmploymentType",
    "employmentOther",
    "employmentSubOther",
    "previousEmploymentCountry",
    "preferredEmploymentTypes",
    "preferredOccupations",
    "preferLocal",
    "preferredLocalLocations",
    "preferOverseas",
    "preferredOverseasLocations",
    "languages",
    "hasOtherLanguages",
    "currentlyStudying",
    "educationBackground",
    "technicalTrainings",
    "eligibilities",
    "professionalLicenses",
    "workExperiences",
    "otherSkills",
    "otherSkillsSpecify",
  ];

  const unassignedFields = Object.keys(client).filter(
    (key) =>
      !allClientFields.includes(key) &&
      !["_id", "__v", "createdAt", "updatedAt", "clientCode"].includes(key),
  );

  return (
    <div className="min-w-0 space-y-5 pb-8">
      {/* Navigation and actions */}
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
            Actions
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

      {/* Identity banner */}
      <header className="relative overflow-hidden bg-[#172B49] text-white">
        <div className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-5 -top-20 h-64 w-64 rounded-full border border-white/10" />

        <div className="relative grid gap-7 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-200">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
              PESO / Client Information System
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center border border-white/20 bg-white/10 text-2xl font-bold tracking-wide">
                {getInitials(client) || <UserRound size={28} />}
              </div>

              <div className="min-w-0">
                <h1 className="break-words text-2xl font-bold tracking-tight sm:text-3xl">
                  {fullName}
                </h1>

                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-blue-100">
                  <span className="inline-flex items-center gap-1.5">
                    <Hash size={13} />
                    {client.clientCode || "No client code assigned"}
                  </span>
                  <span className="hidden text-white/30 sm:inline">|</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} />
                    {client.presentAddress?.barangay ||
                      "Barangay not specified"}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <StatusBadge status={client.employmentStatus} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-white/15 pt-5 lg:min-w-[290px] lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                Date Registered
              </p>
              <p className="mt-2 text-sm font-semibold">
                {formatDate(client.createdAt)}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                Last Modified
              </p>
              <p className="mt-2 text-sm font-semibold">
                {formatDate(client.updatedAt)}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* At-a-glance information strip */}
      <div className="grid grid-cols-2 border-y border-slate-200 bg-white sm:grid-cols-4">
        {[
          {
            label: "Date of Birth",
            value: formatDate(client.birthdate),
            icon: CalendarDays,
          },
          {
            label: "Age",
            value: getAge(client.birthdate),
            icon: UserRound,
          },
          {
            label: "Sex",
            value: displayValue(client.sex),
            icon: UserRound,
          },
          {
            label: "Contact Number",
            value: displayValue(client.contactNumber),
            icon: Phone,
          },
        ].map(({ label, value, icon: Icon }, index) => (
          <div
            key={label}
            className={`flex items-start gap-3 px-4 py-4 sm:px-6 ${
              index % 2 === 0 ? "border-r border-slate-100" : ""
            } ${index < 2 ? "border-b border-slate-100 sm:border-b-0" : ""} ${
              index === 1 ? "sm:border-r" : ""
            }`}
          >
            <Icon size={17} className="mt-0.5 shrink-0 text-[#3B65A0]" />
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {label}
              </p>
              <p className="mt-1 break-words text-sm font-semibold text-slate-800">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Complete client information */}
      <main className="overflow-hidden border border-slate-200 bg-white">
        <ProfileSection
          icon={UserRound}
          title="Personal Information"
          description="Basic identity and demographic information"
        >
          <DataGrid
            items={[
              { label: "First Name", value: client.firstName },
              { label: "Middle Name", value: client.middleName },
              { label: "Last Name", value: client.lastName },
              { label: "Suffix", value: client.suffix },
              { label: "Date of Birth", value: formatDate(client.birthdate) },
              { label: "Age", value: getAge(client.birthdate) },
              { label: "Sex", value: client.sex },
              { label: "Civil Status", value: client.civilStatus },
              { label: "Religion", value: client.religion },
              { label: "Height", value: client.height },
              { label: "TIN Number", value: client.tinNumber },
            ]}
          />

          <div className="mt-7 border-t border-slate-100 pt-5">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Disability Information
            </p>
            <DataGrid
              items={[
                {
                  label: "Disabilities",
                  value: client.disabilities,
                },
                {
                  label: "Other Disability",
                  value: client.disabilityOther,
                },
              ]}
            />
          </div>
        </ProfileSection>

        <ProfileSection
          icon={MapPin}
          title="Address and Contact Information"
          description="Residential address and communication details"
        >
          <DataGrid items={addressFields} />
          <div className="mt-7 border-t border-slate-100 pt-5">
            <DataGrid
              items={[
                { label: "Contact Number", value: client.contactNumber },
                { label: "Email Address", value: client.email },
              ]}
            />
          </div>
        </ProfileSection>

        <ProfileSection
          icon={BriefcaseBusiness}
          title="Employment Information"
          description="Current employment classification and work preferences"
        >
          <DataGrid
            items={[
              { label: "Employment Status", value: client.employmentStatus },
              {
                label: "Employment Category",
                value: client.employmentCategory,
              },
              {
                label: "Self-Employment Type",
                value: client.selfEmploymentType,
              },
              { label: "Other Employment", value: client.employmentOther },
              { label: "Other Subcategory", value: client.employmentSubOther },
              {
                label: "Employment Classification",
                value: getEmploymentCategory(client),
              },
              {
                label: "Previous Employment Country",
                value: client.previousEmploymentCountry,
              },
            ]}
          />

          <div className="mt-7 grid gap-7 border-t border-slate-100 pt-5 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Preferred Employment Types
              </p>
              <TagList items={client.preferredEmploymentTypes} />
            </div>

            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Preferred Occupations
              </p>
              <TagList items={client.preferredOccupations} />
            </div>
          </div>

          <div className="mt-7 grid gap-7 border-t border-slate-100 pt-5 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Local Employment Preference
              </p>
              <DataGrid
                items={[
                  {
                    label: "Interested in Local Employment",
                    value: client.preferLocal,
                  },
                  {
                    label: "Preferred Local Locations",
                    value: client.preferredLocalLocations,
                  },
                ]}
              />
            </div>

            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Overseas Employment Preference
              </p>
              <DataGrid
                items={[
                  {
                    label: "Interested in Overseas Employment",
                    value: client.preferOverseas,
                  },
                  {
                    label: "Preferred Overseas Locations",
                    value: client.preferredOverseasLocations,
                  },
                ]}
              />
            </div>
          </div>
        </ProfileSection>

        <ProfileSection
          icon={GraduationCap}
          title="Educational Background"
          description="Educational attainment and current studies"
        >
          <DataGrid
            items={[
              { label: "Currently Studying", value: client.currentlyStudying },
            ]}
          />

          <div className="mt-6">
            <RecordTable
              items={educationRecords}
              emptyText="No educational records available."
            />
          </div>
        </ProfileSection>

        <ProfileSection
          icon={Languages}
          title="Language Proficiency"
          description="Languages and proficiency information"
        >
          <DataGrid
            items={[
              {
                label: "Has Other Languages",
                value: client.hasOtherLanguages,
              },
            ]}
          />
          <div className="mt-5">
            <RecordTable items={client.languages} />
          </div>
        </ProfileSection>

        <ProfileSection
          icon={Award}
          title="Technical and Vocational Training"
          description="Training programs, qualifications and certifications"
        >
          <RecordTable items={client.technicalTrainings} />
        </ProfileSection>

        <ProfileSection
          icon={Award}
          title="Eligibility and Professional Licenses"
          description="Government eligibility and professional credentials"
        >
          <div className="space-y-7">
            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Eligibilities
              </p>
              <RecordTable items={client.eligibilities} />
            </div>
            <div className="border-t border-slate-100 pt-5">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Professional Licenses
              </p>
              <RecordTable items={client.professionalLicenses} />
            </div>
          </div>
        </ProfileSection>

        <ProfileSection
          icon={BriefcaseBusiness}
          title="Work Experience"
          description="Previous and current employment history"
        >
          <RecordTable items={client.workExperiences} />
        </ProfileSection>

        <ProfileSection
          icon={Award}
          title="Other Skills"
          description="Additional skills and competencies"
        >
          <RecordTable items={client.otherSkills} />
          <div className="mt-5 border-t border-slate-100 pt-5">
            <DataGrid
              items={[
                {
                  label: "Other Skills Specification",
                  value: client.otherSkillsSpecify,
                },
              ]}
            />
          </div>
        </ProfileSection>

        {unassignedFields.length > 0 && (
          <ProfileSection
            icon={FileText}
            title="Additional Record Information"
            description="Other fields returned by the client record"
          >
            <DataGrid
              items={unassignedFields.map((key) => ({
                label: key,
                value: client[key],
              }))}
            />
          </ProfileSection>
        )}
      </main>

      {/* Record footer */}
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
      />
    </div>
  );
}
