import express from "express";
import {
  getPrograms,
  createProgram,
  addProgramEvent,
  updateProgramEvent,
  deleteProgramEvent,
  deleteProgram,
  getProgramDetails,
  getAllProgramsExportData,
  getProgramExportData,
} from "../controllers/programController.js";


const router = express.Router();

router.get("/", getPrograms);
router.post("/", createProgram);
router.delete("/:programId", deleteProgram);

router.get("/:programId/activities", getProgramDetails);

router.post("/:programId/events", addProgramEvent);
router.patch("/:programId/events/:eventId", updateProgramEvent);
router.delete("/:programId/events/:eventId", deleteProgramEvent);

router.get("/:programId/export-data", getProgramExportData);
router.get("/export-data", getAllProgramsExportData);



export default router;
