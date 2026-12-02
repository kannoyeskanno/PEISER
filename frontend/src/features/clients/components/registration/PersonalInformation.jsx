import {
  CheckboxGroup,
  FormSection,
  RadioGroup,
  SectionHeading,
  SelectInput,
  TextInput,
} from "./FormComponents";
import { barangays } from "../../data/barangays.js";
const disabilityOptions = [
  "Visual Disability",
  "Hearing Disability",
  "Speech Disability",
  "Physical Disability",
  "Mental Disability",
  "Other",
  "None",
];

const civilStatusOptions = [
  "Single",
  "Married",
  "Widowed",
  "Separated",
  "Annulled",
];

const suffixOptions = ["Jr.", "Sr.", "II", "III", "IV"];

const religionOptions = [
  "Roman Catholic",
  "Islam",
  "Iglesia ni Cristo",
  "Born Again Christian",
  "Evangelical",
  "Seventh-day Adventist",
  "Jehovah's Witnesses",
  "Baptist",
  "Protestant",
  "Others",
  "Prefer Not to Say",
];

export default function PersonalInformation({ form, update, updateAddress }) {
  const toggleDisability = (value) => {
    const current = form.disabilities || [];

    if (value === "None") {
      update("disabilities", current.includes("None") ? [] : ["None"]);
      update("disabilityOther", "");
      return;
    }

    let next = current.filter((item) => item !== "None");

    next = next.includes(value)
      ? next.filter((item) => item !== value)
      : [...next, value];

    update("disabilities", next);

    if (!next.includes("Other")) {
      update("disabilityOther", "");
    }
  };

  return (
    <div className="space-y-7">
      <SectionHeading
        title="Personal Information"
        description="Enter the client's personal details and contact information."
      />

      <FormSection title="Basic Information">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            label="Surname"
            required
            value={form.lastName}
            onChange={(e) => update("lastName", e.target.value)}
            placeholder="Enter surname"
            autoComplete="family-name"
          />

          <TextInput
            label="First Name"
            required
            value={form.firstName}
            onChange={(e) => update("firstName", e.target.value)}
            placeholder="Enter first name"
            autoComplete="given-name"
          />

          <TextInput
            label="Middle Name"
            value={form.middleName}
            onChange={(e) => update("middleName", e.target.value)}
            placeholder="Enter middle name"
            autoComplete="additional-name"
          />

          <SelectInput
            label="Suffix"
            options={suffixOptions}
            value={form.suffix}
            onChange={(e) => update("suffix", e.target.value)}
            placeholder="None"
          />

          <TextInput
            label="Date of Birth"
            required
            type="date"
            max={new Date().toISOString().split("T")[0]}
            value={form.birthdate}
            onChange={(e) => update("birthdate", e.target.value)}
          />

          <RadioGroup
            label="Sex"
            name="sex"
            required
            options={["Male", "Female"]}
            value={form.sex}
            onChange={(value) => update("sex", value)}
          />

          <SelectInput
            label="Religion"
            options={religionOptions}
            value={form.religion}
            onChange={(e) => update("religion", e.target.value)}
            placeholder="SELECT RELIGION"
          />

          <div className="sm:col-span-2">
            <RadioGroup
              label="Civil Status"
              name="civilStatus"
              required
              options={civilStatusOptions}
              value={form.civilStatus}
              onChange={(value) => update("civilStatus", value)}
            />
          </div>

          <TextInput
            label="TIN Number"
            value={form.tinNumber}
            onChange={(e) => update("tinNumber", e.target.value)}
            placeholder="Enter TIN number"
          />

          <TextInput
            label="Height (cm)"
            type="number"
            min="1"
            max="300"
            step="0.1"
            value={form.height}
            onChange={(e) => update("height", e.target.value)}
            placeholder="e.g. 165"
          />
        </div>
      </FormSection>

      <FormSection title="Present Address">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            label="House Number"
            value={form.presentAddress.houseNumber}
            onChange={(e) => updateAddress("houseNumber", e.target.value)}
            placeholder="House / Lot number"
          />

          <TextInput
            label="Street"
            value={form.presentAddress.street}
            onChange={(e) => updateAddress("street", e.target.value)}
            placeholder="Street name"
          />

          <TextInput
            label="Village / Subdivision"
            value={form.presentAddress.village}
            onChange={(e) => updateAddress("village", e.target.value)}
            placeholder="Village or subdivision"
          />

          <SelectInput
            label="Barangay"
            required
            value={form.presentAddress.barangay}
            onChange={(e) => updateAddress("barangay", e.target.value)}
            options={barangays}
            placeholder="Select barangay"
          />

          <TextInput
            label="Municipality / City"
            required
            value={form.presentAddress.municipality}
            onChange={(e) => updateAddress("municipality", e.target.value)}
            placeholder="Municipality / City"
          />

          <TextInput
            label="Province"
            required
            value={form.presentAddress.province}
            onChange={(e) => updateAddress("province", e.target.value)}
            placeholder="Province"
          />
        </div>
      </FormSection>

      <FormSection title="Contact Information">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput
            label="Contact Number"
            required
            type="tel"
            inputMode="numeric"
            pattern="09[0-9]{9}"
            maxLength={11}
            value={form.contactNumber}
            onChange={(e) =>
              update(
                "contactNumber",
                e.target.value.replace(/\D/g, "").slice(0, 11),
              )
            }
            placeholder="09XXXXXXXXX"
          />

          <TextInput
            label="Email Address"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="example@email.com"
          />
        </div>
      </FormSection>

      <FormSection title="Disability Information">
        <p className="text-xs text-slate-500">
          Select all applicable disabilities. Choose None if not applicable.
        </p>

        <CheckboxGroup
          label="Type of Disability"
          options={disabilityOptions}
          selected={form.disabilities}
          onChange={toggleDisability}
          columns={2}
        />

        {form.disabilities.includes("Other") && (
          <TextInput
            label="Please Specify"
            required
            value={form.disabilityOther}
            onChange={(e) => update("disabilityOther", e.target.value)}
            placeholder="Specify disability"
          />
        )}
      </FormSection>
    </div>
  );
}
