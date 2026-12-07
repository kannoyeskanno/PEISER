
import Transaction from "../models/Transaction.js";

const DEFAULT_TRANSACTIONS = [
  "Provisions to Labor Market",
  "NSRP",
  "Placement Referral/Order",
  "Referral to Livelihood Program",
];

const normalizeName = (value) => String(value || "").trim().toLowerCase();

const isReservedTransaction = (name) =>
  DEFAULT_TRANSACTIONS.some(
    (transaction) => normalizeName(transaction) === normalizeName(name)
  );

export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find()
      .select("name createdAt updatedAt")
      .sort({ name: 1 });

    return res.status(200).json({
      success: true,
      count: transactions.length,
      transactions,
    });
  } catch (error) {
    console.error("Get transactions error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve transactions.",
    });
  }
};

export const createTransaction = async (req, res) => {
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

    if (isReservedTransaction(name)) {
      return res.status(409).json({
        success: false,
        message: "This transaction is already included in the default list.",
      });
    }

    const existing = await Transaction.findOne({
      normalizedName: normalizeName(name),
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "This transaction already exists.",
      });
    }

    const transaction = await Transaction.create({ name });

    return res.status(201).json({
      success: true,
      message: "Transaction added successfully.",
      transaction,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This transaction already exists.",
      });
    }

    console.error("Create transaction error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to add transaction.",
    });
  }
};

export const updateTransaction = async (req, res) => {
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

    if (isReservedTransaction(name)) {
      return res.status(409).json({
        success: false,
        message: "This name is reserved for a default transaction.",
      });
    }

    const transaction = await Transaction.findById(req.params.transactionId);

    if (!transaction) {
      return res.status(404).json({
        success: false,
        message: "Transaction not found.",
      });
    }

    const duplicate = await Transaction.findOne({
      normalizedName: normalizeName(name),
      _id: { $ne: transaction._id },
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "Another transaction already uses this name.",
      });
    }

    transaction.name = name;
    await transaction.save();

    return res.status(200).json({
      success: true,
      message: "Transaction updated successfully.",
      transaction,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Another transaction already uses this name.",
      });
    }

    console.error("Update transaction error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update transaction.",
    });
  }
};

export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findByIdAndDelete(
      req.params.transactionId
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
    console.error("Delete transaction error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete transaction.",
    });
  }
};
