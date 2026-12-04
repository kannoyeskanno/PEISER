
import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    eventName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    eventDate: {
      type: Date,
      required: true,
    },
    remarks: {
      type: String,
      trim: true,
      default: "",
      maxlength: 1000,
    },
  },
  { timestamps: true }
);

const programSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    shortTitle: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      maxlength: 30,
    },
    events: {
      type: [eventSchema],
      default: [],
    },
  },
  { timestamps: true }
);

programSchema.index({ title: 1 }, { unique: true });
programSchema.index({ shortTitle: 1 }, { unique: true });

export default mongoose.model("Program", programSchema);
