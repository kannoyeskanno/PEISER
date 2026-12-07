
import express from "express";
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "../controllers/transactionController.js";

const router = express.Router();

router.get("/", getTransactions);
router.post("/", createTransaction);
router.patch("/:transactionId", updateTransaction);
router.delete("/:transactionId", deleteTransaction);

export default router;
