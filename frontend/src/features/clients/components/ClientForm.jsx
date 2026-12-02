import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  UserPlus,
  X,
  AlertCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { employmentData } from "../data/employmentData.js";
import StepIndicator, { registrationSteps } from "./registration/StepIndicator";
import { createClient } from "../api/clientApi";
import PersonalInformation from "./registration/PersonalInformation";
import EmploymentStatus from "./registration/EmploymentStatus";
import JobPreference from "./registration/JobPreference";
import LanguageProficiency from "./registration/LanguageProficiency";
import EducationalBackground from "./registration/EducationalBackground";
import TechnicalVocationalTraining from "./registration/TechnicalVocationalTraining";
import EligibilityProfessionalLicense from "./registration/EligibilityProfessionalLicense";
import WorkExperience from "./registration/WorkExperience";
import OtherSkills from "./registration/OtherSkills";
import { toUpperCaseDeep } from "../utils/fromHelpers.js";

const TEST_MODE = false;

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

  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [savedClient, setSavedClient] = useState(null);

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

    setCurrentStep((prev) => Math.min(prev + 1, stageComponents.length - 1));
  };

  const goPrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleOpenConfirmation = () => {
    if (currentStep !== stageComponents.length - 1) return;

    if (!TEST_MODE && !formRef.current?.reportValidity()) return;

    setSaveError("");
    setShowConfirmation(true);
  };

  const confirmSave = async () => {
    if (isSaving) return;

    setIsSaving(true);
    setSaveError("");

    try {
      const payload = {
        ...form,
        presentAddress: { ...form.presentAddress },
        disabilities: [...form.disabilities],
        preferredEmploymentTypes: [...form.preferredEmploymentTypes],
        preferredOccupations: [...form.preferredOccupations],
        preferredLocalLocations: [...form.preferredLocalLocations],
        preferredOverseasLocations: [...form.preferredOverseasLocations],
        languages: form.languages.map((item) => ({ ...item })),
        educationBackground: {
          elementary: { ...form.educationBackground.elementary },
          secondary: { ...form.educationBackground.secondary },
          tertiary: { ...form.educationBackground.tertiary },
          graduateStudies: {
            ...form.educationBackground.graduateStudies,
          },
        },
        technicalTrainings: form.technicalTrainings.map((item) => ({
          ...item,
        })),
        eligibilities: form.eligibilities.map((item) => ({
          ...item,
        })),
        professionalLicenses: form.professionalLicenses.map((item) => ({
          ...item,
        })),
        workExperiences: form.workExperiences.map((item) => ({
          ...item,
        })),
        otherSkills: [...form.otherSkills],
      };

      const saved = await createClient(toUpperCaseDeep(payload));

      setSavedClient(saved);
      setShowConfirmation(false);
      setShowSuccess(true);
    } catch (error) {
      setSaveError(error.message || "Something went wrong while saving.");
    } finally {
      setIsSaving(false);
    }
  };

  const finishRegistration = () => {
    if (savedClient) {
      onSubmit?.(savedClient);
    }

    onClose?.();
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
        <StepIndicator currentStep={currentStep} />
        <form
          ref={formRef}
          onSubmit={(e) => e.preventDefault()}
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

            {currentStep < stageComponents.length - 1 ? (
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
                type="button"
                onClick={handleOpenConfirmation}
                className="flex items-center gap-2 rounded-lg bg-peso-700 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-peso-900"
              >
                <Check size={16} />
                Save Client
              </button>
            )}
          </div>
        </form>
      </div>
      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="absolute inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-peso-50 text-peso-700">
              <AlertCircle size={28} />
            </div>

            <h3 className="text-center text-lg font-bold text-slate-800">
              Confirm Client Registration
            </h3>

            <p className="mt-2 text-center text-sm leading-relaxed text-slate-500">
              Are you sure you want to save this client's registration
              information? Please make sure all details are correct.
            </p>

            {saveError && (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                <span>{saveError}</span>
              </div>
            )}

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                disabled={isSaving}
                onClick={() => {
                  setShowConfirmation(false);
                  setSaveError("");
                }}
                className="flex-1 rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
              >
                Go Back
              </button>

              <button
                type="button"
                disabled={isSaving}
                onClick={confirmSave}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-peso-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-peso-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSaving ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Check size={15} />
                    Confirm & Save
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccess && (
        <div className="absolute inset-0 z-[80] flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-7 text-center shadow-2xl">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
              <CheckCircle2 size={34} />
            </div>

            <h3 className="text-lg font-bold text-slate-800">
              Registration Successful!
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              The client has been successfully registered and saved to the PESO
              database.
            </p>

            {savedClient && (
              <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Registered Client
                </p>

                <p className="mt-1 font-semibold text-slate-800">
                  {savedClient.firstName} {savedClient.middleName}{" "}
                  {savedClient.lastName} {savedClient.suffix}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={finishRegistration}
              className="mt-6 w-full rounded-lg bg-peso-700 px-5 py-3 text-xs font-semibold text-white transition hover:bg-peso-900"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
