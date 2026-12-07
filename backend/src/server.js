import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import clientRoutes from "./routes/clientRoutes.js";
import programRoutes from "./routes/programRoutes.js";
import jobVacancyRoutes from "./routes/jobVacancyRoutes.js";
import transactionRoutes from "./routes/transactionRoutes.js";
import userTransactionRoutes from "./routes/userTransactionRoutes.js";


dotenv.config();

const app = express();

const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
};

app.use(cors(corsOptions));

app.use(express.json({ limit: "2mb" }));

app.get("/api/v1/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "PESO MIS API is running.",
  });
});

app.use("/api/v1/clients", clientRoutes);
app.use("/api/v1/programs", programRoutes);
app.use("/api/v1/job-vacancies", jobVacancyRoutes);
app.use("/api/v1/transactions", transactionRoutes);
app.use("/api/v1/transactions", userTransactionRoutes);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Allowed frontend origin: ${corsOptions.origin}`);
  });
};

startServer();
