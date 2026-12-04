import mongoose from "mongoose";

const clientSchema = new mongoose.Schema(
  {
    clientCode: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },

    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    middleName: {
      type: String,
      default: "",
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    suffix: {
      type: String,
      default: "",
      trim: true,
    },
    birthdate: {
      type: String,
      default: "",
    },
    sex: {
      type: String,
      default: "Male",
    },
    religion: {
      type: String,
      default: "",
    },
    civilStatus: {
      type: String,
      default: "",
    },
    tinNumber: {
      type: String,
      default: "",
    },
    height: {
      type: String,
      default: "",
    },
    disabilities: {
      type: [String],
      default: [],
    },
    disabilityOther: {
      type: String,
      default: "",
    },

    presentAddress: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    contactNumber: {
      type: String,
      default: "",
    },
    email: {
      type: String,
      default: "",
      trim: true,
    },

    employmentStatus: {
      type: String,
      default: "Unemployed",
    },
    employmentCategory: {
      type: String,
      default: "",
    },
    selfEmploymentType: {
      type: String,
      default: "",
    },
    employmentOther: {
      type: String,
      default: "",
    },
    employmentSubOther: {
      type: String,
      default: "",
    },
    previousEmploymentCountry: {
      type: String,
      default: "",
    },

    preferredEmploymentTypes: {
      type: [String],
      default: [],
    },
    preferredOccupations: {
      type: [String],
      default: [],
    },
    preferLocal: {
      type: Boolean,
      default: false,
    },
    preferredLocalLocations: {
      type: [String],
      default: [],
    },
    preferOverseas: {
      type: Boolean,
      default: false,
    },
    preferredOverseasLocations: {
      type: [String],
      default: [],
    },

    languages: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    hasOtherLanguages: {
      type: Boolean,
      default: false,
    },

    currentlyStudying: {
      type: String,
      default: "",
    },
    educationBackground: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    technicalTrainings: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    eligibilities: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    professionalLicenses: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    workExperiences: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    otherSkills: {
      type: [String],
      default: [],
    },
    otherSkillsSpecify: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const Client = mongoose.models.Client || mongoose.model("Client", clientSchema);

export default Client;
