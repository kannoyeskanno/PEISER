import JobVacancy from "../models/JobVacancy.js";

export const getJobVacancies = async (req, res) => {
  try {
    const vacancies = await JobVacancy.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: vacancies.length,
      data: vacancies,
    });
  } catch (error) {
    console.error("Get job vacancies error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve job vacancies.",
    });
  }
};

export const createJobVacancy = async (req, res) => {
  try {
    const {
      companyName,
      birRegistered,
      tin,
      position,
      salary,
      employmentType,
      jobDescription,
      address,
      contactNumber,
    } = req.body;

    if (
      !companyName?.trim() ||
      !position?.trim() ||
      !salary?.trim() ||
      !employmentType ||
      !jobDescription?.trim() ||
      !address?.trim() ||
      !contactNumber?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please complete all required fields.",
      });
    }

    const vacancy = await JobVacancy.create({
      companyName,
      birRegistered: birRegistered === true || birRegistered === "true",
      tin,
      position,
      salary,
      employmentType,
      jobDescription,
      address,
      contactNumber,
    });

    return res.status(201).json({
      success: true,
      message: "Job vacancy created successfully.",
      data: vacancy,
    });
  } catch (error) {
    console.error("Create job vacancy error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create job vacancy.",
    });
  }
};
