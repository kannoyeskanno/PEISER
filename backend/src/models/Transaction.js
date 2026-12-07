
import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    normalizedName: {
      type: String,
      required: true,
      unique: true,
      select: false,
    },
  },
  { timestamps: true }
);

transactionSchema.pre("validate", function () {
  if (this.name) {
    this.name = this.name.trim();
    this.normalizedName = this.name.toLowerCase();
  }
});

export default mongoose.model("Transaction", transactionSchema);
