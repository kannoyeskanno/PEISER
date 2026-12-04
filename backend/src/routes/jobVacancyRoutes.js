import express from "express";
import {
  getJobVacancies,
  createJobVacancy,
} from "../controllers/jobVacancyController.js";

const router = express.Router();

router.get("/", getJobVacancies);
router.post("/", createJobVacancy);

export default router;
