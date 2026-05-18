import express from "express";
import {
  getProjects,
  getDashboardStats,
  getCostChartData,
} from "../controllers/projectController.js";

const router = express.Router();

router.get("/stats", getDashboardStats);
router.get("/chart", getCostChartData);
router.get("/", getProjects);

export default router;
