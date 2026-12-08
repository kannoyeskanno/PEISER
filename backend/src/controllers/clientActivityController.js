import mongoose from "mongoose";
import Client from "../models/Client.js";
import ClientActivity from "../models/ClientActivity.js";

const PLACEMENT_TRANSACTION = "Placement Referral/Order";

export const createClientActivity = async (req, res) => {
  try {
    const { id: clientId } = req.params;

    // --------------------------------------------------
    // VALIDATE CLIENT
    // --------------------------------------------------

    if (!mongoose.isValidObjectId(clientId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid client ID.",
      });
    }

    const client = await Client.findById(clientId);

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found.",
      });
    }

    // --------------------------------------------------
    // REQUEST DATA
    // --------------------------------------------------

    const {
      programId,
      programTitle,
      shortTitle,
      eventId,
      eventName,
      eventDate,
      transactions,
      transactionDate,
      remarks,
      peisRegistrationStatus,
      employerName,
      employerAddress,
      position,
      employmentType,
      employmentDate,
    } = req.body;

    // --------------------------------------------------
    // VALIDATE PROGRAM
    // --------------------------------------------------

    if (
      !programId ||
      !mongoose.isValidObjectId(programId) ||
      typeof programTitle !== "string" ||
      !programTitle.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Select a valid PESO program.",
      });
    }

    // --------------------------------------------------
    // VALIDATE EVENT
    // --------------------------------------------------

    if (
      !eventId ||
      !mongoose.isValidObjectId(eventId) ||
      typeof eventName !== "string" ||
      !eventName.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Select a valid program event.",
      });
    }

    // --------------------------------------------------
    // VALIDATE TRANSACTIONS
    // --------------------------------------------------

    if (!Array.isArray(transactions) || transactions.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Select at least one transaction.",
      });
    }

    const normalizedTransactions = [
      ...new Set(
        transactions
          .filter((transaction) => typeof transaction === "string")
          .map((transaction) => transaction.trim())
          .filter(Boolean),
      ),
    ];

    if (normalizedTransactions.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Select at least one valid transaction.",
      });
    }

    if (normalizedTransactions.length !== transactions.length) {
      return res.status(400).json({
        success: false,
        message: "One or more selected transactions are invalid.",
      });
    }

    // --------------------------------------------------
    // VALIDATE TRANSACTION DATE
    // --------------------------------------------------

    if (!transactionDate || Number.isNaN(new Date(transactionDate).getTime())) {
      return res.status(400).json({
        success: false,
        message: "Select a valid transaction date.",
      });
    }

    // --------------------------------------------------
    // PLACEMENT VALIDATION
    // --------------------------------------------------

    const isPlacement = normalizedTransactions.includes(PLACEMENT_TRANSACTION);

    if (isPlacement) {
      if (!peisRegistrationStatus?.trim()) {
        return res.status(400).json({
          success: false,
          message: "Placement Details: Select the PEIS registration status.",
        });
      }

      if (!employerName?.trim()) {
        return res.status(400).json({
          success: false,
          message: "Placement Details: Enter the employer name.",
        });
      }

      if (!employerAddress?.trim()) {
        return res.status(400).json({
          success: false,
          message: "Placement Details: Enter the employer address.",
        });
      }

      if (!position?.trim()) {
        return res.status(400).json({
          success: false,
          message: "Placement Details: Enter the job position.",
        });
      }

      if (!employmentType?.trim()) {
        return res.status(400).json({
          success: false,
          message: "Placement Details: Select the employment type.",
        });
      }

      if (!employmentDate || Number.isNaN(new Date(employmentDate).getTime())) {
        return res.status(400).json({
          success: false,
          message: "Placement Details: Select a valid employment date.",
        });
      }
    }

    // --------------------------------------------------
    // SAVE CLIENT ACTIVITY
    // --------------------------------------------------

    const activity = await ClientActivity.create({
      clientId,

      programId,
      programTitle: programTitle.trim(),
      shortTitle: shortTitle?.trim() || "",

      eventId,
      eventName: eventName.trim(),
      eventDate: eventDate || null,

      // Save multiple transactions as an array.
      transactions: normalizedTransactions,

      transactionDate,
      remarks: remarks?.trim() || "",

      ...(isPlacement && {
        peisRegistrationStatus: peisRegistrationStatus.trim(),
        employerName: employerName.trim(),
        employerAddress: employerAddress.trim(),
        position: position.trim(),
        employmentType: employmentType.trim(),
        employmentDate,
      }),
    });

    return res.status(201).json({
      success: true,
      message: "Client activity registered successfully.",
      data: activity,
    });
  } catch (error) {
    console.error("Create client activity error:", error);

    // Mongoose validation errors
    if (error.name === "ValidationError") {
      const validationMessages = Object.values(error.errors).map(
        (item) => item.message,
      );

      return res.status(400).json({
        success: false,
        message: validationMessages.join(" "),
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to register client activity. Please try again.",
    });
  }
};

// --------------------------------------------------
// GET CLIENT ACTIVITIES
// --------------------------------------------------

export const getClientActivities = async (req, res) => {
  try {
    const { id: clientId } = req.params;

    if (!mongoose.isValidObjectId(clientId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid client ID.",
      });
    }

    const clientExists = await Client.exists({
      _id: clientId,
    });

    if (!clientExists) {
      return res.status(404).json({
        success: false,
        message: "Client not found.",
      });
    }

    const activities = await ClientActivity.find({ clientId })
      .sort({ transactionDate: -1, createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      data: activities,
    });
  } catch (error) {
    console.error("Get client activities error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve client activities.",
    });
  }
};
