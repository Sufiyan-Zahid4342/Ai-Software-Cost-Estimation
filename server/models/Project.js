// server/models/Project.js
import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  projectType: { type: String, default: "Untitled Project" },
  description: { type: String },                    // For AI estimations

  // Input fields
  features: Number,
  developers: Number,
  complexity: { type: String, enum: ["low", "medium", "high"] },
  projectTypeCategory: { type: String },            // web, mobile, ai, etc.
  teamExperience: { type: String, enum: ["junior", "mid", "senior"] },
  deadlinePressure: { type: String, enum: ["low", "normal", "high"] },
  developmentMode: { type: String }, // organic | semi-detached | embedded (traditional)

  // Results from different models
  simple: {
    effort: Number,
    cost: Number,
    schedule: String
  },
  cocomo: {
    effort: Number,
    cost: Number,
    schedule: String,
    kloc: Number,
    developmentMode: String,
    modeLabel: String,
    nominalEffort: Number,
    eafProduct: Number,
  },
  ai: {
    effort: Number,
    cost: Number,
    schedule: String,
    estimatedFeatureCount: Number,
    featuresBreakdown: Array,
    risks: Array,
    assumptions: Array,
    confidence: Number
  },

  // Final recommended values
  finalEffort: Number,
  finalCost: Number,
  finalSchedule: String,

  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Project", ProjectSchema);