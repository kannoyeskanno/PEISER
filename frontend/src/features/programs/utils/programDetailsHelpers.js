export function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-PH", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function getClientName(client) {
  if (!client) return "Unknown Client";

  const name = [
    client.firstName,
    client.middleName,
    client.lastName,
    client.suffix,
  ]
    .filter(Boolean)
    .join(" ");

  return name || client.fullName || "Unknown Client";
}

export function getClientAddress(client) {
  const address = client?.presentAddress;

  if (!address) return "Address not available";

  if (typeof address === "string") return address;

  return (
    [
      address.houseNumber,
      address.street,
      address.village,
      address.barangay,
      address.municipality,
      address.province,
    ]
      .filter(Boolean)
      .join(", ") || "Address not available"
  );
}

export function getTransactions(activity) {
  if (Array.isArray(activity.transactions) && activity.transactions.length) {
    return activity.transactions;
  }

  return activity.transaction ? [activity.transaction] : [];
}
