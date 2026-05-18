// // estimationRoutes.js
// import express from "express";
// import { estimateProject } from "../controllers/estimationController.js";

// const router = express.Router();

// router.post("/estimate", estimateProject);


// export default router;

// server/routes/estimationRoutes.js
import express from "express";
import { estimateProject } from "../controllers/estimationController.js";
import { getSimilarProjects } from "../controllers/estimationController.js";   // ← Added

const router = express.Router();

router.post("/estimate", estimateProject);
router.get("/similar/:projectId", getSimilarProjects);   // Similar projects

export default router;