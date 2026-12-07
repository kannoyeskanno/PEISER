
import mongoose from "mongoose";
import Client from "../models/Client.js";
import ClientActivity from "../models/ClientActivity.js";

// CREATE CLIENT ACTIVITY
export const createClientActivity = async (req, res) => {
  try {
    const { id: clientId } = req.params;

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

    const {
      programId,
      programTitle,
      shortTitle,
      eventId,
      eventName,
      eventDate,
      transaction,
      transactionDate,
      remarks,
      peisRegistrationStatus,
      employerName,
      employerAddress,
      position,
      employmentType,
      employmentDate,
    } = req.body;

    // Required field validation
    if (
      !programId ||
      !mongoose.isValidObjectId(programId) ||
      !programTitle?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid PESO program is required.",
      });
    }

    if (
      !eventId ||
      !mongoose.isValidObjectId(eventId) ||
      !eventName?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid program event is required.",
      });
    }

    if (!transaction?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Transaction is required.",
      });
    }

    if (
      !transactionDate ||
      Number.isNaN(new Date(transactionDate).getTime())
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid transaction date is required.",
      });
    }

    const isPlacement =
      transaction.trim() === "Placement Referral/Order";

    if (
      isPlacement &&
      (!peisRegistrationStatus?.trim() ||
        !employerName?.trim() ||
        !employerAddress?.trim() ||
        !position?.trim() ||
        !employmentType?.trim() ||
        !employmentDate ||
        Number.isNaN(new Date(employmentDate).getTime()))
    ) {
      return res.status(400).json({
        success: false,
        message: "Complete all required placement details.",
      });
    }

    const activity = await ClientActivity.create({
      clientId,
      programId,
      programTitle: programTitle.trim(),
      shortTitle: shortTitle?.trim() || "",
      eventId,
      eventName: eventName.trim(),
      eventDate: eventDate || null,
      transaction: transaction.trim(),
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
      message: "Client activity saved successfully.",
      data: activity,
    });
  } catch (error) {
    console.error("Create client activity error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save client activity.",
    });
  }
};

// GET CLIENT ACTIVITIES
export const getClientActivities = async (req, res) => {
  try {
    const { id: clientId } = req.params;

    if (!mongoose.isValidObjectId(clientId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid client ID.",
      });
    }

    const clientExists = await Client.exists({ _id: clientId });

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
