// server/controllers/projectController.js
import Project from "../models/Project.js";

// Get All Projects for History
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find()
      .sort({ createdAt: -1 })
      .limit(20); // Limit recent projects

    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Dashboard Stats
export const getDashboardStats = async (req, res) => {
  try {
    const projects = await Project.find();

    const totalProjects = projects.length;
    const totalCost = projects.reduce((sum, p) => sum + (p.finalCost || p.estimatedCost || 0), 0);
    const totalEffort = projects.reduce((sum, p) => sum + (p.finalEffort || p.estimatedEffort || 0), 0);

    const avgCost = totalProjects > 0 ? Math.round(totalCost / totalProjects) : 0;

    res.json({
      totalProjects,
      totalCost,
      totalEffort,
      avgCost,
      lastUpdated: new Date()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Chart Data for Analytics
export const getCostChartData = async (req, res) => {
  try {
    const projects = await Project.aggregate([
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" }
          },
          totalCost: { $sum: "$finalCost" },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);

    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};