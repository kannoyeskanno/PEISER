import mongoose from "mongoose";
import Client from "../models/Client.js";
import Counter from "../models/Counter.js";

// CREATE CLIENT
export const createClient = async (req, res) => {
  try {
    const { firstName, lastName } = req.body;

    if (!firstName?.trim() || !lastName?.trim()) {
      return res.status(400).json({
        success: false,
        message: "First name and last name are required.",
      });
    }

    const year = new Date().getFullYear();

    const counter = await Counter.findOneAndUpdate(
      { _id: `client-${year}` },
      { $inc: { sequence: 1 } },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    );

    const clientCode = `PESO-${year}-${String(counter.sequence).padStart(
      4,
      "0",
    )}`;

    const client = await Client.create({
      ...req.body,
      clientCode,
    });

    return res.status(201).json({
      success: true,
      message: "Client registered successfully.",
      data: client,
    });
  } catch (error) {
    console.error("Create client error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to register client.",
    });
  }
};

// GET ALL CLIENTS
export const getClients = async (req, res) => {
  try {
    const {
      search = "",
      barangay = "",
      employmentStatus = "",
      page = 1,
      limit = 5,
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.max(1, Number(limit) || 5);

    const filter = {};

    if (search.trim()) {
      const regex = new RegExp(search.trim(), "i");

      filter.$or = [
        { firstName: regex },
        { middleName: regex },
        { lastName: regex },
        { clientCode: regex },
        { contactNumber: regex },
      ];
    }

    if (barangay) {
      filter["presentAddress.barangay"] = barangay;
    }

    if (employmentStatus) {
      filter.employmentStatus = employmentStatus;
    }

    const totalRecords = await Client.countDocuments(filter);

    const clients = await Client.find(filter)
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * pageSize)
      .limit(pageSize);

    return res.status(200).json({
      success: true,
      data: clients,
      pagination: {
        totalRecords,
        currentPage,
        pageSize,
        totalPages: Math.ceil(totalRecords / pageSize),
      },
    });
  } catch (error) {
    console.error("Get clients error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve clients.",
    });
  }
};

// GET CLIENT STATISTICS
export const getClientStats = async (req, res) => {
  try {
    const [total, employed, unemployed, other] = await Promise.all([
      Client.countDocuments(),
      Client.countDocuments({ employmentStatus: "Employed" }),
      Client.countDocuments({ employmentStatus: "Unemployed" }),
      Client.countDocuments({
        employmentStatus: {
          $in: ["Underemployed", "Not in Labor Force"],
        },
      }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        total,
        employed,
        unemployed,
        other,
      },
    });
  } catch (error) {
    console.error("Get client statistics error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve client statistics.",
    });
  }
};

// GET CLIENT BY ID
export const getClientById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid client ID.",
      });
    }

    const client = await Client.findById(req.params.id);

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: client,
    });
  } catch (error) {
    console.error("Get client error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve client.",
    });
  }
};

// UPDATE CLIENT
export const updateClient = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid client ID.",
      });
    }

    const updateData = { ...req.body };

    delete updateData._id;
    delete updateData.id;
    delete updateData.clientCode;
    delete updateData.createdAt;

    const client = await Client.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Client updated successfully.",
      data: client,
    });
  } catch (error) {
    console.error("Update client error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update client.",
    });
  }
};

// DELETE CLIENT
export const deleteClient = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid client ID.",
      });
    }

    const client = await Client.findByIdAndDelete(req.params.id);

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Client deleted successfully.",
    });
  } catch (error) {
    console.error("Delete client error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete client.",
    });
  }
};
