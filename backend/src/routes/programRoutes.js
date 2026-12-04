
import express from "express";
import {
  getPrograms,
  createProgram,
  addProgramEvent,
  updateProgramEvent,
  deleteProgramEvent,
} from "../controllers/programController.js";

const router = express.Router();

router.get("/", getPrograms);
router.post("/", createProgram);

router.post("/:programId/events", addProgramEvent);
router.patch("/:programId/events/:eventId", updateProgramEvent);
router.delete("/:programId/events/:eventId", deleteProgramEvent);

export default router;
