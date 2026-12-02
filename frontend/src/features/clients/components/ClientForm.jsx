import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, UserPlus, X } from "lucide-react";
import { employmentData } from "../data/employmentData.js";
import StepIndicator, { registrationSteps } from "./registration/StepIndicator";

import PersonalInformation from "./registration/PersonalInformation";
import EmploymentStatus from "./registration/EmploymentStatus";
import JobPreference from "./registration/JobPreference";
import LanguageProficiency from "./registration/LanguageProficiency";
import EducationalBackground from "./registration/EducationalBackground";
import TechnicalVocationalTraining from "./registration/TechnicalVocationalTraining";
import EligibilityProfessionalLicense from "./registration/EligibilityProfessionalLicense";
import WorkExperience from "./registration/WorkExperience";
import OtherSkills from "./registration/OtherSkills";

const TEST_MODE = true;

const initialForm = {
  firstName: "",
  middleName: "",
  lastName: "",
  suffix: "",
  birthdate: "",
  sex: "Male",
  religion: "",
  civilStatus: "",
  tinNumber: "",
  height: "",
  disabilities: [],
  disabilityOther: "",

  presentAddress: {
    houseNumber: "",
    street: "",
    village: "",
    barangay: "",
    municipality: "Vinzons",
    province: "Camarines Norte",
  },

  contactNumber: "",
  email: "",

  employmentStatus: "Unemployed",
  employmentCategory: "",
  selfEmploymentType: "",
  employmentOther: "",
  employmentSubOther: "",
  previousEmploymentCountry: "",

  preferredEmploymentTypes: [],
  preferredOccupations: ["", "", ""],
  preferLocal: false,
  preferredLocalLocations: ["", "", ""],
  preferOverseas: false,
  preferredOverseasLocations: ["", "", ""],

  languages: [],
  hasOtherLanguages: false,

  currentlyStudying: "",
  educationBackground: {
    elementary: {
      school: "",
      status: "",
      yearGraduated: "",
      levelReached: "",
      lastYearAttended: "",
    },
    secondary: {
      school: "",
      curriculum: "",
      strand: "",
      status: "",
      yearGraduated: "",
      levelReached: "",
      lastYearAttended: "",
    },
    tertiary: {
      school: "",
      course: "",
      status: "",
      yearGraduated: "",
      levelReached: "",
      lastYearAttended: "",
    },
    graduateStudies: {
      school: "",
      course: "",
      status: "",
      yearGraduated: "",
      levelReached: "",
      lastYearAttended: "",
    },
  },

  technicalTrainings: [],

  eligibilities: [],
  professionalLicenses: [],

  workExperiences: [],

  otherSkills: [],
  otherSkillsSpecify: "",
};

const stageComponents = [
  PersonalInformation,
  EmploymentStatus,
  JobPreference,
  LanguageProficiency,
  EducationalBackground,
  TechnicalVocationalTraining,
  EligibilityProfessionalLicense,
  WorkExperience,
  OtherSkills,
];

export default function ClientForm({ onClose, onSubmit }) {
  const [form, setForm] = useState(initialForm);
  const [currentStep, setCurrentStep] = useState(0);
  const formRef = useRef(null);

  const update = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const updateAddress = (field, value) => {
    setForm((prev) => ({
      ...prev,
      presentAddress: {
        ...prev.presentAddress,
        [field]: value,
      },
    }));
  };

  const goNext = () => {
    if (!TEST_MODE && !formRef.current?.reportValidity()) return;

    setCurrentStep((prev) => Math.min(prev + 1, registrationSteps.length - 1));
  };
  const goPrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!TEST_MODE && !formRef.current?.reportValidity()) return;

    onSubmit({
      ...form,
      presentAddress: { ...form.presentAddress },
      disabilities: [...form.disabilities],
      preferredIndustries: [...form.preferredIndustries],
      languages: form.languages.map((item) => ({ ...item })),
      educationBackground: {
        elementary: { ...form.educationBackground.elementary },
        secondary: { ...form.educationBackground.secondary },
        tertiary: { ...form.educationBackground.tertiary },
        graduateStudies: { ...form.educationBackground.graduateStudies },
      },
      technicalTrainings: form.technicalTrainings.map((item) => ({ ...item })),
      eligibilities: form.eligibilities.map((item) => ({ ...item })),
      professionalLicenses: form.professionalLicenses.map((item) => ({
        ...item,
      })),
      workExperiences: form.workExperiences.map((item) => ({ ...item })),
      otherSkills: [...form.otherSkills],
      otherSkillsSpecify: form.otherSkillsSpecify,
    });
  };

  const CurrentStage = stageComponents[currentStep];

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-3 sm:p-4">
      <div className="flex max-h-[95vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-peso-50 text-peso-700">
              <UserPlus size={20} />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-800">
                Register New Client
              </h2>
              <p className="text-xs text-slate-400">PESO Client Registration</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close form"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={19} />
          </button>
        </div>
        {/* Progress */}
        <StepIndicator currentStep={currentStep} />
        {/* Form Content */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
            <CurrentStage
              form={form}
              update={update}
              updateAddress={updateAddress}
              employmentData={employmentData}
            />

            <p className="mt-8 border-t border-slate-100 pt-4 text-[11px] leading-relaxed text-slate-400">
              Client information is collected for PESO profiling and employment
              services. Records must be handled in accordance with applicable
              data privacy regulations.
            </p>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-4 sm:px-7">
            <button
              type="button"
              onClick={currentStep === 0 ? onClose : goPrevious}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              {currentStep === 0 ? (
                "Cancel"
              ) : (
                <>
                  <ArrowLeft size={15} />
                  Previous
                </>
              )}
            </button>

            {currentStep < registrationSteps.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="flex items-center gap-2 rounded-lg bg-peso-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-peso-900"
              >
                Next Step
                <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-peso-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-peso-900"
              >
                <Check size={16} />
                Save Client
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
