import mongoose from "mongoose";

const jobVacancySchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    birRegistered: {
      type: Boolean,
      default: false,
    },
    tin: {
      type: String,
      trim: true,
      default: "",
    },
    position: {
      type: String,
      required: true,
      trim: true,
    },
    salary: {
      type: String,
      required: true,
      trim: true,
    },
    employmentType: {
      type: String,
      required: true,
      enum: [
        "Full-time",
        "Part-time",
        "Contractual",
        "Temporary",
        "Casual",
        "Internship",
        "Project-based",
      ],
    },
    jobDescription: {
      type: String,
      required: true,
      trim: true,
    },
    address: {
      type: String,
      required: true,
      trim: true,
    },
    contactNumber: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model("JobVacancy", jobVacancySchema);
