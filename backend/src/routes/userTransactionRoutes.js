
import express from "express";

import {
  getUserTransactions,
  createUserTransaction,
  updateUserTransaction,
  deleteUserTransaction,
} from "../controllers/userTransactionController.js";

const router = express.Router();

router.get("/", getUserTransactions);
router.post("/", createUserTransaction);
router.patch("/:transactionId", updateUserTransaction);
router.delete("/:transactionId", deleteUserTransaction);

export default router;
