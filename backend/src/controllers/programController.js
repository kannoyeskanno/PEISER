import Program from "../models/Program.js";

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
          title: { $regex: `^${escapeRegex(normalizedTitle)}$`, $options: "i" },
        },
        { shortTitle: normalizedShortTitle },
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

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}


export const addProgramEvent = async (req, res) => {
  try {
    const { eventName, eventDate, remarks } = req.body;

    if (!eventName?.trim() || !eventDate) {
      return res.status(400).json({
        success: false,
        message: "Event name and event date are required.",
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
      eventDate,
      remarks: remarks?.trim() || "",
    });

    await program.save();

    res.status(201).json({
      success: true,
      message: "Event added successfully.",
      program,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Unable to add event.",
    });
  }
};

// Edit an event
export const updateProgramEvent = async (req, res) => {
  try {
    const { eventName, eventDate, remarks } = req.body;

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

    if (!eventName?.trim() || !eventDate) {
      return res.status(400).json({
        success: false,
        message: "Event name and event date are required.",
      });
    }

    event.eventName = eventName.trim();
    event.eventDate = eventDate;
    event.remarks = remarks?.trim() || "";

    await program.save();

    res.json({
      success: true,
      message: "Event updated successfully.",
      program,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Unable to update event.",
    });
  }
};

// Delete an event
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

    res.json({
      success: true,
      message: "Event deleted successfully.",
      program,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Unable to delete event.",
    });
  }
};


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
