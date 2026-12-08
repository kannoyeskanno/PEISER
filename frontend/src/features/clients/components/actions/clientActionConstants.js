export const PLACEMENT_TRANSACTION = "Placement Referral/Order";

export const DEFAULT_TRANSACTIONS = [
  "Provisions to Labor Market",
  "NSRP",
  PLACEMENT_TRANSACTION,
  "Referral to Livelihood Program",
];

export const EMPLOYMENT_TYPES = [
  "Permanent",
  "Contractual",
  "Temporary",
  "Casual",
  "Job Order",
  "Project-Based",
  "Seasonal",
  "Probationary",
  "Part-Time",
  "Self-Employed",
  "Others",
];

export const INITIAL_FORM = {
  programId: "",
  eventId: "",
  transactions: [],
  peisRegistrationStatus: "",
  employerName: "",
  employerAddress: "",
  position: "",
  employmentType: "",
  employmentDate: "",
};

export const INITIAL_NEW_EVENT = {
  eventName: "",
  // eventDate: "",
  // remarks: "",
};
