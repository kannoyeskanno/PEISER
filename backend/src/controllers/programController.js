import mongoose from "mongoose";
import Program from "../models/Program.js";
import ClientActivity from "../models/ClientActivity.js";
import Client from "../models/Client.js";


export const getPrograms = async (req, res) => {
  try {
    const programs = await Program.find().sort({ title: 1 });

    return res.status(200).json({
      success: true,
      count: programs.length,
      programs,
    });
  } catch (error) {
    console.error("Get programs error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve programs.",
    });
  }
};

// --------------------------------------------------
// CREATE PROGRAM
// --------------------------------------------------

export const createProgram = async (req, res) => {
  try {
    const { title, shortTitle } = req.body;

    if (!title?.trim() || !shortTitle?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Program title and shortened title are required.",
      });
    }

    const normalizedTitle = title.trim();
    const normalizedShortTitle = shortTitle.trim().toUpperCase();

    const existingProgram = await Program.findOne({
      $or: [
        {
          title: {
            $regex: `^${escapeRegex(normalizedTitle)}$`,
            $options: "i",
          },
        },
        {
          shortTitle: normalizedShortTitle,
        },
      ],
    });

    if (existingProgram) {
      return res.status(409).json({
        success: false,
        message:
          existingProgram.shortTitle.toLowerCase() ===
          normalizedShortTitle.toLowerCase()
            ? "A program with this shortened title already exists."
            : "A program with this title already exists.",
      });
    }

    const program = await Program.create({
      title: normalizedTitle,
      shortTitle: normalizedShortTitle,
    });

    return res.status(201).json({
      success: true,
      message: "Program created successfully.",
      program,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This program title or shortened title already exists.",
      });
    }

    console.error("Create program error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create program.",
    });
  }
};

// --------------------------------------------------
// REGEX HELPER
// --------------------------------------------------

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// --------------------------------------------------
// ADD PROGRAM EVENT
// --------------------------------------------------

export const addProgramEvent = async (req, res) => {
  try {
    const { eventName } = req.body;

    if (!eventName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Event name is required.",
      });
    }

    const program = await Program.findById(req.params.programId);

    if (!program) {
      return res.status(404).json({
        success: false,
        message: "Program not found.",
      });
    }

    program.events.push({
      eventName: eventName.trim(),
    });

    await program.save();

    return res.status(201).json({
      success: true,
      message: "Event added successfully.",
      program,
    });
  } catch (error) {
    console.error("Add program event error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to add event.",
    });
  }
};

// --------------------------------------------------
// UPDATE PROGRAM EVENT
// --------------------------------------------------

export const updateProgramEvent = async (req, res) => {
  try {
    const { eventName } = req.body;

    if (!eventName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Event name is required.",
      });
    }

    const program = await Program.findById(req.params.programId);

    if (!program) {
      return res.status(404).json({
        success: false,
        message: "Program not found.",
      });
    }

    const event = program.events.id(req.params.eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    event.eventName = eventName.trim();

    await program.save();

    return res.status(200).json({
      success: true,
      message: "Event updated successfully.",
      program,
    });
  } catch (error) {
    console.error("Update program event error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to update event.",
    });
  }
};

// --------------------------------------------------
// DELETE PROGRAM EVENT
// --------------------------------------------------

export const deleteProgramEvent = async (req, res) => {
  try {
    const program = await Program.findById(req.params.programId);

    if (!program) {
      return res.status(404).json({
        success: false,
        message: "Program not found.",
      });
    }

    const event = program.events.id(req.params.eventId);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    event.deleteOne();

    await program.save();

    return res.status(200).json({
      success: true,
      message: "Event deleted successfully.",
      program,
    });
  } catch (error) {
    console.error("Delete program event error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to delete event.",
    });
  }
};

// --------------------------------------------------
// DELETE PROGRAM
// --------------------------------------------------

export const deleteProgram = async (req, res) => {
  try {
    const program = await Program.findByIdAndDelete(req.params.programId);

    if (!program) {
      return res.status(404).json({
        success: false,
        message: "Program not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Program deleted successfully.",
    });
  } catch (error) {
    console.error("Delete program error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete program.",
    });
  }
};

// --------------------------------------------------
// GET PROGRAM DETAILS
// --------------------------------------------------

export const getProgramDetails = async (req, res) => {
  try {
    const { programId } = req.params;

    if (!mongoose.isValidObjectId(programId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid program ID.",
      });
    }

    const program = await Program.findById(programId).lean();

    if (!program) {
      return res.status(404).json({
        success: false,
        message: "Program not found.",
      });
    }

    const activities = await ClientActivity.find({ programId })
      .populate({
        path: "clientId",
        model: Client,
        select: [
          "clientCode",
          "firstName",
          "middleName",
          "lastName",
          "suffix",
          "sex",
          "contactNumber",
          "email",
          "presentAddress",
        ].join(" "),
      })
      .sort({
        transactionDate: -1,
        createdAt: -1,
      })
      .lean();

    const uniqueClients = new Set();
    const yearlyData = {};

    let totalTransactions = 0;

    activities.forEach((activity) => {
      const clientId =
        activity.clientId?._id?.toString() || activity.clientId?.toString();

      if (clientId) {
        uniqueClients.add(clientId);
      }

      const transactions =
        Array.isArray(activity.transactions) && activity.transactions.length
          ? activity.transactions
          : activity.transaction
            ? [activity.transaction]
            : [];

      totalTransactions += transactions.length;

      const date = activity.transactionDate
        ? new Date(activity.transactionDate)
        : null;

      const year =
        date && !Number.isNaN(date.getTime())
          ? String(date.getFullYear())
          : "Unknown";

      if (!yearlyData[year]) {
        yearlyData[year] = {
          year,
          clients: new Set(),
          activities: 0,
          transactions: 0,
        };
      }

      yearlyData[year].activities += 1;
      yearlyData[year].transactions += transactions.length;

      if (clientId) {
        yearlyData[year].clients.add(clientId);
      }
    });

    const yearlySummary = Object.values(yearlyData)
      .map((item) => ({
        year: item.year,
        totalClients: item.clients.size,
        totalActivities: item.activities,
        totalTransactions: item.transactions,
      }))
      .sort((a, b) => {
        if (a.year === "Unknown") return 1;
        if (b.year === "Unknown") return -1;

        return Number(b.year) - Number(a.year);
      });

    return res.status(200).json({
      success: true,
      program,
      summary: {
        totalClients: uniqueClients.size,
        totalActivities: activities.length,
        totalTransactions,
        totalEvents: program.events?.length || 0,
      },
      yearlySummary,
      activities,
    });
  } catch (error) {
    console.error("Get program details error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve program details.",
    });
  }
};

// --------------------------------------------------
// GET COMPLETE PROGRAM EXPORT DATA
// --------------------------------------------------

export const getProgramExportData = async (req, res) => {
  try {
    const { programId } = req.params;

    // Validate program ID
    if (!mongoose.isValidObjectId(programId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid program ID.",
      });
    }

    // Retrieve program
    const program = await Program.findById(programId).lean();

    if (!program) {
      return res.status(404).json({
        success: false,
        message: "Program not found.",
      });
    }

    // Retrieve all activities and complete client profiles
    const activities = await ClientActivity.find({ programId })
      .populate({
        path: "clientId",
        model: Client,
      })
      .sort({
        transactionDate: -1,
        createdAt: -1,
      })
      .lean();

    // Normalize transactions for current and legacy records
    const exportActivities = activities.map((activity) => {
      const transactions =
        Array.isArray(activity.transactions) && activity.transactions.length
          ? activity.transactions
          : activity.transaction
            ? [activity.transaction]
            : [];

      return {
        ...activity,
        transactions,
      };
    });

    // Calculate export summary
    const uniqueClients = new Set(
      exportActivities
        .map((activity) => activity.clientId?._id?.toString())
        .filter(Boolean),
    );

    const totalTransactionTypes = exportActivities.reduce(
      (total, activity) => total + activity.transactions.length,
      0,
    );

    return res.status(200).json({
      success: true,
      message: "Program export data retrieved successfully.",

      program: {
        _id: program._id,
        title: program.title,
        shortTitle: program.shortTitle,
        events: program.events || [],
      },

      summary: {
        totalActivities: exportActivities.length,
        totalUniqueClients: uniqueClients.size,
        totalTransactionTypes,
      },

      activities: exportActivities,
    });
  } catch (error) {
    console.error("Get program export data error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve program export data.",
    });
  }
};

export const getAllProgramsExportData = async (req, res) => {
  try {
    const activities = await ClientActivity.find()
      .populate("clientId")
      .sort({ transactionDate: -1, createdAt: -1 })
      .lean();

    const programIds = [
      ...new Set(activities.map((activity) => String(activity.programId))),
    ];

    const programs = await Program.find({
      _id: { $in: programIds },
    }).lean();

    const programMap = new Map(
      programs.map((program) => [String(program._id), program]),
    );

    const exportActivities = activities.map((activity) => {
      const program = programMap.get(String(activity.programId));

      return {
        ...activity,
        programTitle: activity.programTitle || program?.title || "",
        shortTitle: activity.shortTitle || program?.shortTitle || "",
        transactions:
          activity.transactions?.length > 0
            ? activity.transactions
            : activity.transaction
              ? [activity.transaction]
              : [],
      };
    });

    return res.status(200).json({
      success: true,
      count: exportActivities.length,
      activities: exportActivities,
    });
  } catch (error) {
    console.error("Get all programs export data error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve export data.",
    });
  }
};