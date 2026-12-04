import {
  Award,
  BriefcaseBusiness,
  GraduationCap,
  Languages,
  MapPin,
  UserRound,
} from "lucide-react";
import { DataGrid, ProfileSection, RecordTable, TagList } from "./ProfilePrimitives";
import {
  getAddressFields,
  getEmploymentCategory,
} from "./profileUtils";

export function PersonalInformationSection({ client }) {
  return (
    <ProfileSection
      icon={UserRound}
      title="Personal Information"
      description="Demographic details and other personal information"
    >
      {/* Name, birthdate, age and sex are already represented in the profile identity area. */}
      <DataGrid
        items={[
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
            { label: "Disabilities", value: client.disabilities },
            { label: "Other Disability", value: client.disabilityOther },
          ]}
        />
      </div>
    </ProfileSection>
  );
}

export function AddressContactSection({ client }) {
  return (
    <ProfileSection
      icon={MapPin}
      title="Address and Contact Information"
      description="Residential address and communication details"
    >
      <DataGrid items={getAddressFields(client.presentAddress)} />
      <div className="mt-7 border-t border-slate-100 pt-5">
        <DataGrid
          items={[
            { label: "Contact Number", value: client.contactNumber },
            { label: "Email Address", value: client.email },
          ]}
        />
      </div>
    </ProfileSection>
  );
}

export function EmploymentSection({ client }) {
  return (
    <ProfileSection
      icon={BriefcaseBusiness}
      title="Employment Information"
      description="Employment classification and work preferences"
    >
      {/* Employment status is displayed in the profile header. */}
      <DataGrid
        items={[
          { label: "Employment Category", value: client.employmentCategory },
          { label: "Self-Employment Type", value: client.selfEmploymentType },
          { label: "Other Employment", value: client.employmentOther },
          { label: "Other Subcategory", value: client.employmentSubOther },
          { label: "Employment Classification", value: getEmploymentCategory(client) },
          { label: "Previous Employment Country", value: client.previousEmploymentCountry },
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
              { label: "Interested in Local Employment", value: client.preferLocal },
              { label: "Preferred Local Locations", value: client.preferredLocalLocations },
            ]}
          />
        </div>
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Overseas Employment Preference
          </p>
          <DataGrid
            items={[
              { label: "Interested in Overseas Employment", value: client.preferOverseas },
              { label: "Preferred Overseas Locations", value: client.preferredOverseasLocations },
            ]}
          />
        </div>
      </div>
    </ProfileSection>
  );
}

export function EducationSection({ client }) {
  const education = client.educationBackground || {};
  const levels = [
    ["Graduate Studies", education.graduateStudies],
    ["Tertiary", education.tertiary],
    ["Secondary", education.secondary],
    ["Elementary", education.elementary],
  ];

  const records = levels
    .filter(([, record]) => record && typeof record === "object")
    .map(([educationLevel, record]) => ({ ...record, educationLevel }));

  return (
    <ProfileSection
      icon={GraduationCap}
      title="Educational Background"
      description="Educational attainment and current studies"
    >
      <DataGrid items={[{ label: "Currently Studying", value: client.currentlyStudying }]} />
      <div className="mt-6">
        <RecordTable items={records} emptyText="No educational records available." />
      </div>
    </ProfileSection>
  );
}

export function LanguageSection({ client }) {
  return (
    <ProfileSection
      icon={Languages}
      title="Language Proficiency"
      description="Languages and proficiency information"
    >
      <DataGrid items={[{ label: "Has Other Languages", value: client.hasOtherLanguages }]} />
      <div className="mt-5">
        <RecordTable items={client.languages} />
      </div>
    </ProfileSection>
  );
}

export function TrainingCredentialsSection({ client }) {
  return (
    <>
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
    </>
  );
}

export function WorkExperienceSection({ client }) {
  return (
    <ProfileSection
      icon={BriefcaseBusiness}
      title="Work Experience"
      description="Previous and current employment history"
    >
      <RecordTable items={client.workExperiences} />
    </ProfileSection>
  );
}

export function SkillsSection({ client }) {
  return (
    <ProfileSection
      icon={Award}
      title="Other Skills"
      description="Additional skills and competencies"
    >
      <RecordTable items={client.otherSkills} />
      <div className="mt-5 border-t border-slate-100 pt-5">
        <DataGrid
          items={[{ label: "Other Skills Specification", value: client.otherSkillsSpecify }]}
        />
      </div>
    </ProfileSection>
  );
}
