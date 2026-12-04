export const DASH = "—";

export const formatDate = (value) => {
  if (!value) return DASH;

  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(value))
    ? new Date(`${value}T00:00:00`)
    : new Date(value);

  if (Number.isNaN(date.getTime())) return String(value);

  return date.toLocaleDateString("en-PH", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

export const getAge = (birthdate) => {
  if (!birthdate) return DASH;

  const birth = new Date(`${birthdate}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return DASH;

  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();

  if (
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
  ) {
    age -= 1;
  }

  return age >= 0 ? `${age} years old` : DASH;
};

export const getFullName = (client = {}) =>
  [client.firstName, client.middleName, client.lastName, client.suffix]
    .filter(Boolean)
    .join(" ") || "Unnamed Client";

export const displayValue = (value) => {
  if (value === null || value === undefined || value === "") return DASH;
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) {
    return value.length ? value.map(displayValue).join(", ") : DASH;
  }
  if (typeof value === "object") return DASH;
  return String(value);
};

export const getAddressFields = (address) => {
  if (!address || typeof address !== "object") {
    return [{ label: "Complete Address", value: address }];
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

export const getEmploymentCategory = (client = {}) =>
  client.employmentSubOther ||
  client.selfEmploymentType ||
  client.employmentOther ||
  client.employmentCategory ||
  DASH;

export const getRecordLabel = (key) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/_/g, " ")
    .replace(/^./, (char) => char.toUpperCase());

export const formatRecordValue = (key, value) => {
  if (value === null || value === undefined || value === "") return DASH;
  if (typeof value === "boolean") return value ? "Yes" : "No";

  if (Array.isArray(value)) {
    return value
      .map((entry) =>
        typeof entry === "object" && entry !== null
          ? Object.entries(entry)
              .filter(([field]) => !["_id", "__v"].includes(field))
              .map(([field, entryValue]) => `${getRecordLabel(field)}: ${displayValue(entryValue)}`)
              .join(" | ")
          : displayValue(entry),
      )
      .join("; ");
  }

  if (typeof value === "object") {
    return (
      Object.entries(value)
        .filter(([field]) => !["_id", "__v"].includes(field))
        .map(([field, entryValue]) => `${getRecordLabel(field)}: ${displayValue(entryValue)}`)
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
