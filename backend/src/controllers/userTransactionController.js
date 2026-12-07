
import UserTransaction from "../models/UserTransaction.js";

const DEFAULT_TRANSACTIONS = [
  "Provisions to Labor Market",
  "NSRP",
  "Placement Referral/Order",
  "Referral to Livelihood Program",
];

const normalizeName = (name) => String(name || "").trim().toLowerCase();

const isDefaultTransaction = (name) =>
  DEFAULT_TRANSACTIONS.some(
    (transaction) => normalizeName(transaction) === normalizeName(name)
  );

// GET ALL CUSTOM TRANSACTIONS
export const getUserTransactions = async (req, res) => {
  try {
    const transactions = await UserTransaction.find()
      .select("name createdAt updatedAt")
      .sort({ name: 1 });

    return res.status(200).json({
      success: true,
      transactions,
    });
  } catch (error) {
    console.error("Get user transactions error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve transactions.",
    });
  }
};

// CREATE CUSTOM TRANSACTION
export const createUserTransaction = async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Transaction name is required.",
      });
    }

    if (name.length > 150) {
      return res.status(400).json({
        success: false,
        message: "Transaction name cannot exceed 150 characters.",
      });
    }

    if (isDefaultTransaction(name)) {
      return res.status(409).json({
        success: false,
        message: "This transaction is already included in the default list.",
      });
    }

    const normalizedName = normalizeName(name);

    const existingTransaction = await UserTransaction.findOne({
      normalizedName,
    });

    if (existingTransaction) {
      return res.status(409).json({
        success: false,
        message: "This transaction already exists.",
      });
    }

    const transaction = await UserTransaction.create({
      name,
      normalizedName,
    });

    return res.status(201).json({
      success: true,
      message: "Transaction saved successfully.",
      transaction,
    });
  } catch (error) {
    console.error("Create user transaction error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This transaction already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to save transaction.",
    });
  }
};

// UPDATE CUSTOM TRANSACTION
export const updateUserTransaction = async (req, res) => {
  try {
    const { transactionId } = req.params;
    const name = String(req.body.name || "").trim();

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Transaction name is required.",
      });
    }

    if (name.length > 150) {
      return res.status(400).json({
        success: false,
        message: "Transaction name cannot exceed 150 characters.",
      });
    }

    if (isDefaultTransaction(name)) {
      return res.status(409).json({
        success: false,
        message: "This name is reserved for a default transaction.",
      });
    }

    const transaction = await UserTransaction.findById(transactionId);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found.",
      });
    }

    const normalizedName = normalizeName(name);

    const duplicate = await UserTransaction.findOne({
      normalizedName,
      _id: { $ne: transactionId },
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "This transaction already exists.",
      });
    }

    transaction.name = name;
    transaction.normalizedName = normalizedName;

    await transaction.save();

    return res.status(200).json({
      success: true,
      message: "Transaction updated successfully.",
      transaction,
    });
  } catch (error) {
    console.error("Update user transaction error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This transaction already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to update transaction.",
    });
  }
};

// DELETE CUSTOM TRANSACTION
export const deleteUserTransaction = async (req, res) => {
  try {
    const { transactionId } = req.params;

    const transaction = await UserTransaction.findByIdAndDelete(
      transactionId
    );

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Transaction deleted successfully.",
    });
  } catch (error) {
    console.error("Delete user transaction error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete transaction.",
    });
  }
};
