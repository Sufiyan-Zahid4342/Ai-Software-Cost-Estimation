import "./config/loadEnv.js";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import estimationRoutes from "./routes/estimationRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", estimationRoutes);
app.use("/api/projects", projectRoutes);

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
  });
};

start();
