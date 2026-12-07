
import mongoose from "mongoose";

const userTransactionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Transaction name is required."],
      trim: true,
      maxlength: [150, "Transaction name cannot exceed 150 characters."],
    },

    normalizedName: {
      type: String,
      required: true,
      unique: true,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

userTransactionSchema.pre("validate", function () {
  if (this.name) {
    this.name = this.name.trim();
    this.normalizedName = this.name.toLowerCase();
  }
});

const UserTransaction = mongoose.model(
  "UserTransaction",
  userTransactionSchema
);

export default UserTransaction;
