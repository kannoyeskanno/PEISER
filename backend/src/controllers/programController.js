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
