// server/controllers/estimationController.js
import Project from "../models/Project.js";
import { calculateEstimation, estimateWithAI } from "../services/estimationService.js";

// ==================== MAIN ESTIMATION ====================
export const estimateProject = async (req, res) => {
  try {
    const { 
      features, 
      developers, 
      complexity, 
      projectType, 
      teamExperience, 
      deadlinePressure,
      developmentMode,
      costDrivers,
      description,
      useAI = false
    } = req.body;

    if (!developers || developers < 1) {
      return res.status(400).json({ error: "At least 1 developer is required" });
    }

    let result;

    if (useAI && description) {
      result = await estimateWithAI(description, { developers, complexity, teamExperience });
    } else {
      result = calculateEstimation({
        features,
        developers,
        complexity,
        projectType,
        teamExperience,
        deadlinePressure,
        developmentMode,
        costDrivers: costDrivers || {},
      });
    }

    const rawName = String(req.body.projectTypeName || req.body.projectName || "").trim();
    const displayName = (
      rawName ||
      (!useAI && projectType ? String(projectType) : "") ||
      "Untitled Project"
    ).trim() || "Untitled Project";

    const category =
      req.body.projectTypeCategory ||
      projectType ||
      (useAI ? "ai" : "web");

    const aiFeatRaw = result.estimatedFeatureCount ?? result.ai?.estimatedFeatureCount;
    const aiFeatNum = Number(aiFeatRaw);
    const featureCount = useAI
      ? Number.isFinite(aiFeatNum)
        ? Math.max(0, Math.round(aiFeatNum))
        : Number(features) || 0
      : Number(features) || 0;

    const project = await Project.create({
      projectType: displayName,
      description,
      features: featureCount,
      developers: Number(developers),
      complexity,
      projectTypeCategory: category,
      teamExperience,
      deadlinePressure,
      developmentMode: useAI ? undefined : result.cocomo?.developmentMode,

      simple: result.simple,
      cocomo: result.cocomo,
      ai: result.ai,

      finalEffort: result.final?.effort || result.ai?.effort,
      finalCost: result.final?.cost || result.ai?.cost,
      finalSchedule: result.final?.schedule || result.ai?.schedule,
    });

    res.json({
      success: true,
      project,
      ...result
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

// ==================== SIMILAR PROJECTS ====================
export const getSimilarProjects = async (req, res) => {
  try {
    const { projectId } = req.params;
    
    if (!projectId) {
      return res.status(400).json({ error: "Project ID is required" });
    }

    const currentProject = await Project.findById(projectId);
    
    if (!currentProject) {
      return res.status(404).json({ error: "Project not found" });
    }

    // Find similar projects
    const similar = await Project.find({
      _id: { $ne: projectId }
    })
    .sort({ createdAt: -1 })
    .limit(5);

    res.json(similar);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch similar projects" });
  }
};