
import { Router } from "express";

import {
  createClient,
  getClients,
  getClientById,
  getClientStats,
  updateClient,
  deleteClient,
} from "../controllers/clientController.js";

import {
  createClientActivity,
  getClientActivities,
} from "../controllers/clientActivityController.js";

const router = Router();

router.get("/stats", getClientStats);
router.get("/", getClients);

router.post("/", createClient);

// Client activities
router.get("/:id/activities", getClientActivities);
router.post("/:id/activities", createClientActivity);

// Individual client routes
router.get("/:id", getClientById);
router.put("/:id", updateClient);
router.delete("/:id", deleteClient);

export default router;
