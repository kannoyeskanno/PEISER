
import mongoose from "mongoose";
import dns from "node:dns";

export default async function connectDB() {
  try {
    // Use public DNS resolvers for MongoDB Atlas SRV lookup
    dns.setServers(["8.8.8.8", "8.8.4.4"]);

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}
