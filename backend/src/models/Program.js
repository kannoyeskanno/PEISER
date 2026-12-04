import mongoose from "mongoose";

const programSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Program title is required."],
      trim: true,
      maxlength: 150,
    },
    shortTitle: {
      type: String,
      required: [true, "Shortened title is required."],
      trim: true,
      uppercase: true,
      maxlength: 30,
    },
  },
  {
    timestamps: true,
  },
);

programSchema.index({ title: 1 }, { unique: true });
programSchema.index({ shortTitle: 1 }, { unique: true });

const Program = mongoose.model("Program", programSchema);

export default Program;
