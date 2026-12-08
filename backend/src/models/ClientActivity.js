import mongoose from "mongoose";

const clientActivitySchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Client",
      required: true,
      index: true,
    },

    programId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    programTitle: {
      type: String,
      required: true,
      trim: true,
    },

    shortTitle: {
      type: String,
      trim: true,
      default: "",
    },

    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },

    eventName: {
      type: String,
      required: true,
      trim: true,
    },

    eventDate: {
      type: Date,
      default: null,
    },

    transactions: {
      type: [String],
      required: true,
      validate: {
        validator: (value) => Array.isArray(value) && value.length > 0,
        message: "Please select at least one transaction.",
      },
    },

    transactionDate: {
      type: Date,
      required: true,
    },

    remarks: {
      type: String,
      trim: true,
      default: "",
    },

    // Placement-specific information
    peisRegistrationStatus: {
      type: String,
      trim: true,
      default: "",
    },

    employerName: {
      type: String,
      trim: true,
      default: "",
    },

    employerAddress: {
      type: String,
      trim: true,
      default: "",
    },

    position: {
      type: String,
      trim: true,
      default: "",
    },

    employmentType: {
      type: String,
      trim: true,
      default: "",
    },

    employmentDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

clientActivitySchema.index({ clientId: 1, createdAt: -1 });

const ClientActivity = mongoose.model("ClientActivity", clientActivitySchema);

export default ClientActivity;
