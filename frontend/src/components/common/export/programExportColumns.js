const formatDate = (value) => {
  if (!value) return "";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleDateString("en-PH", {
        timeZone: "Asia/Manila",
        year: "numeric",
        month: "long",
        day: "2-digit",
      });
};

const formatDateTime = (value) => {
  if (!value) return "";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleString("en-PH", {
        timeZone: "Asia/Manila",
        year: "numeric",
        month: "long",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
};

const calculateAge = (birthdate) => {
  if (!birthdate) return "";

  const birth = new Date(birthdate);

  if (Number.isNaN(birth.getTime())) return "";

  const today = new Date();

  if (birth > today) return "";

  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();

  if (today.getDate() < birth.getDate()) {
    months--;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return `${years}y ${months}mos`;
};

const getValue = (object, keys, fallback = "") => {
  for (const key of keys) {
    const value = object?.[key];

    if (value !== undefined && value !== null && value !== "") {
      return value;
    }
  }

  return fallback;
};

const getAddress = (client) => client?.presentAddress || {};

// --------------------------------------------------
// EDUCATIONAL BACKGROUND
// --------------------------------------------------

const getEducation = (client) => client?.educationBackground || {};

const hasEducationRecord = (record) => {
  if (!record || typeof record !== "object") return false;

  return Object.values(record).some(
    (value) =>
      value !== null && value !== undefined && String(value).trim() !== "",
  );
};

const isGraduated = (record) => {
  const status = String(record?.status || "")
    .trim()
    .toLowerCase();

  return ["graduated", "graduate", "completed"].includes(status);
};

const getHighestEducation = (client) => {
  const education = getEducation(client);

  const graduateStudies = education.graduateStudies || {};
  const tertiary = education.tertiary || {};
  const secondary = education.secondary || {};
  const elementary = education.elementary || {};

  // Graduate studies completed
  if (isGraduated(graduateStudies)) {
    return "GRADUATE STUDIES GRADUATE";
  }

  // College completed
  if (isGraduated(tertiary)) {
    return "COLLEGE GRADUATE";
  }

  // College attended but not completed
  if (hasEducationRecord(tertiary)) {
    return "COLLEGE UNDERGRADUATE";
  }

  // High school completed
  if (isGraduated(secondary)) {
    return "HIGH SCHOOL GRADUATE";
  }

  // High school attended but not completed
  if (hasEducationRecord(secondary)) {
    return "HIGH SCHOOL LEVEL";
  }

  // Elementary completed
  if (isGraduated(elementary)) {
    return "ELEMENTARY GRADUATE";
  }

  // Elementary attended but not completed
  if (hasEducationRecord(elementary)) {
    return "ELEMENTARY LEVEL";
  }

  return "";
};

const getHighestEducationCourse = (client) => {
  const education = getEducation(client);

  const graduateStudies = education.graduateStudies || {};
  const tertiary = education.tertiary || {};

  // Use graduate studies course if completed
  if (isGraduated(graduateStudies)) {
    return getValue(graduateStudies, [
      "course",
      "degree",
      "program",
      "fieldOfStudy",
    ]);
  }

  // Otherwise, use the tertiary course
  return getValue(tertiary, [
    "course",
    "degree",
    "major",
    "fieldOfStudy",
    "program",
  ]);
};

const getClientName = (client) =>
  [client?.firstName, client?.middleName, client?.lastName, client?.suffix]
    .filter(Boolean)
    .join(" ");

const getSex = (client) => {
  const sex = String(client?.sex || "")
    .trim()
    .toLowerCase();

  if (sex === "male" || sex === "m") return "M";
  if (sex === "female" || sex === "f") return "F";

  return "";
};

const getDisability = (client) => {
  const disabilities = Array.isArray(client?.disabilities)
    ? client.disabilities
    : [];

  return [...disabilities, client?.disabilityOther].filter(Boolean).join(", ");
};

const getPreferredPositions = (client) => {
  const positions = client?.preferredOccupations || [];

  return Array.isArray(positions) ? positions.join(", ") : positions;
};

const getSkills = (client) => {
  const skills = Array.isArray(client?.otherSkills) ? client.otherSkills : [];

  return [...skills, client?.otherSkillsSpecify].filter(Boolean).join(", ");
};

const getWorkExperience = (client) => client?.workExperiences || [];

const getEmploymentStatus = (activity, client) =>
  activity?.employmentType || client?.employmentStatus || "";

const getFourPs = (client) => {
  const value = getValue(
    client,
    ["fourPs", "is4Ps", "isFourPs", "4ps", "fourPsBeneficiary"],
    "No",
  );

  if (typeof value === "boolean") return value ? "Yes" : "No";

  const normalized = String(value).trim().toLowerCase();

  if (["yes", "y", "true", "1"].includes(normalized)) return "Yes";
  if (["no", "n", "false", "0"].includes(normalized)) return "No";

  return value || "No";
};

const column = (key, label, accessor, defaultSelected = false) => ({
  key,
  label,
  accessor,
  defaultSelected,
});

export const programExportColumns = [
  // DEFAULT COLUMNS
  column("officeName", "Office Name", () => "Vinzons, Camarines Norte", true),

  column("areaType", "Area Type", () => "Municipality", true),

  column("areaClass", "Area Class", () => "3rd Class", true),

  column(
    "program",
    "Program",
    (row) => row.programTitle || row.programId?.title || row.shortTitle || "",
    true,
  ),

  column(
    "transactionDate",
    "Transaction Date",
    (row) => formatDate(row.transactionDate),
    true,
  ),

  column("employer", "Employer", (row) => row.employerName, true),

  column("position", "Position", (row) => row.position, true),

  column(
    "employmentStatus",
    "Employment Status",
    (row) => getEmploymentStatus(row, row.clientId),
    true,
  ),

  column(
    "clientName",
    "Name (Client)",
    (row) => getClientName(row.clientId),
    true,
  ),

  column(
    "birthdate",
    "Birthdate",
    (row) => formatDate(row.clientId?.birthdate),
    true,
  ),

  column("age", "Age", (row) => calculateAge(row.clientId?.birthdate), true),

  column("sex", "Sex", (row) => getSex(row.clientId), true),

  column(
    "civilStatus",
    "Civil Status",
    (row) => row.clientId?.civilStatus,
    true,
  ),

  column(
    "street",
    "Street",
    (row) =>
      getValue(getAddress(row.clientId), [
        "street",
        "streetName",
        "houseNumber",
        "streetAddress",
      ]),
    true,
  ),

  column(
    "barangay",
    "Barangay",
    (row) => getValue(getAddress(row.clientId), ["barangay", "barangayName"]),
    true,
  ),

  column(
    "cityMunicipality",
    "City/Municipality",
    (row) =>
      getValue(
        getAddress(row.clientId),
        ["city", "municipality", "cityMunicipality"],
        "Vinzons",
      ),
    true,
  ),

  column(
    "province",
    "Province",
    (row) =>
      getValue(getAddress(row.clientId), ["province"], "Camarines Norte"),
    true,
  ),

  column(
    "region",
    "Region",
    (row) =>
      getValue(getAddress(row.clientId), ["region"], "Region 5 (Bicol Region)"),
    true,
  ),

  column("email", "Email", (row) => row.clientId?.email, true),

  column(
    "phoneNumber",
    "Phone Number",
    (row) => row.clientId?.contactNumber,
    true,
  ),

  column(
    "clientEmploymentStatus",
    "Client Employment Status",
    (row) => row.clientId?.employmentStatus,
    true,
  ),

  column(
    "educationLevel",
    "Education Level",
    (row) => getHighestEducation(row.clientId),
    true,
  ),

  column(
    "course",
    "Course",
    (row) => getHighestEducationCourse(row.clientId),
    true,
  ),

  column("fourPs", "4Ps", (row) => getFourPs(row.clientId), true),

  column(
    "disability",
    "Disability",
    (row) => getDisability(row.clientId),
    true,
  ),

  column(
    "preferredPosition",
    "Preferred Position",
    (row) => getPreferredPositions(row.clientId),
    true,
  ),

  column("skills", "Skills", (row) => getSkills(row.clientId), true),

  column(
    "workExperience",
    "Work Experience",
    (row) => getWorkExperience(row.clientId),
    true,
  ),

  column(
    "registrationDate",
    "Registration Date",
    (row) => formatDate(row.clientId?.createdAt),
    true,
  ),

  column("remarks", "Remarks", (row) => row.remarks, true),

  column("encoder", "Encoder", () => "PESO Vinzons", true),

  column(
    "dateEncoded",
    "Date Encoded",
    (row) => formatDateTime(row.transactionDate),
    true,
  ),

  // ADDITIONAL COLUMNS
  // These remain available in the selector but are unchecked by default.

  column("clientCode", "Client Code", (row) => row.clientId?.clientCode),
  column("firstName", "First Name", (row) => row.clientId?.firstName),
  column("middleName", "Middle Name", (row) => row.clientId?.middleName),
  column("lastName", "Last Name", (row) => row.clientId?.lastName),
  column("suffix", "Suffix", (row) => row.clientId?.suffix),
  column("religion", "Religion", (row) => row.clientId?.religion),
  column("tinNumber", "TIN Number", (row) => row.clientId?.tinNumber),
  column("height", "Height", (row) => row.clientId?.height),
  column("disabilities", "Disabilities", (row) => row.clientId?.disabilities),
  column(
    "disabilityOther",
    "Other Disability",
    (row) => row.clientId?.disabilityOther,
  ),

  column(
    "employmentCategory",
    "Employment Category",
    (row) => row.clientId?.employmentCategory,
  ),
  column(
    "selfEmploymentType",
    "Self-Employment Type",
    (row) => row.clientId?.selfEmploymentType,
  ),
  column(
    "employmentOther",
    "Other Employment Category",
    (row) => row.clientId?.employmentOther,
  ),
  column(
    "employmentSubOther",
    "Other Employment Subcategory",
    (row) => row.clientId?.employmentSubOther,
  ),
  column(
    "previousEmploymentCountry",
    "Previous Employment Country",
    (row) => row.clientId?.previousEmploymentCountry,
  ),

  column(
    "preferredEmploymentTypes",
    "Preferred Employment Types",
    (row) => row.clientId?.preferredEmploymentTypes,
  ),
  column(
    "preferredOccupations",
    "Preferred Occupations",
    (row) => row.clientId?.preferredOccupations,
  ),
  column(
    "preferLocal",
    "Prefers Local Employment",
    (row) => row.clientId?.preferLocal,
  ),
  column(
    "preferredLocalLocations",
    "Preferred Local Locations",
    (row) => row.clientId?.preferredLocalLocations,
  ),
  column(
    "preferOverseas",
    "Prefers Overseas Employment",
    (row) => row.clientId?.preferOverseas,
  ),
  column(
    "preferredOverseasLocations",
    "Preferred Overseas Locations",
    (row) => row.clientId?.preferredOverseasLocations,
  ),

  column("languages", "Languages", (row) => row.clientId?.languages),
  column(
    "hasOtherLanguages",
    "Has Other Languages",
    (row) => row.clientId?.hasOtherLanguages,
  ),
  column(
    "currentlyStudying",
    "Currently Studying",
    (row) => row.clientId?.currentlyStudying,
  ),
  column(
    "educationBackground",
    "Educational Background",
    (row) => row.clientId?.educationBackground,
  ),
  column(
    "technicalTrainings",
    "Technical/Vocational Trainings",
    (row) => row.clientId?.technicalTrainings,
  ),
  column(
    "eligibilities",
    "Eligibilities",
    (row) => row.clientId?.eligibilities,
  ),
  column(
    "professionalLicenses",
    "Professional Licenses",
    (row) => row.clientId?.professionalLicenses,
  ),
  column(
    "workExperiences",
    "Work Experiences",
    (row) => row.clientId?.workExperiences,
  ),
  column("otherSkills", "Other Skills", (row) => row.clientId?.otherSkills),
  column(
    "otherSkillsSpecify",
    "Other Skills Specification",
    (row) => row.clientId?.otherSkillsSpecify,
  ),

  column("programShortTitle", "Program Short Title", (row) => row.shortTitle),
  column("eventName", "Event Name", (row) => row.eventName),
  column("eventDate", "Event Date", (row) => formatDate(row.eventDate)),
  column("transactions", "Transactions", (row) => row.transactions),

  column(
    "peisRegistrationStatus",
    "PEIS Registration Status",
    (row) => row.peisRegistrationStatus,
  ),
  column("employerAddress", "Employer Address", (row) => row.employerAddress),
  column("employmentType", "Employment Type", (row) => row.employmentType),
  column("employmentDate", "Employment Date", (row) =>
    formatDate(row.employmentDate),
  ),
];
