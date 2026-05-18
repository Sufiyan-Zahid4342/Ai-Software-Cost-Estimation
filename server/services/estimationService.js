// // server/services/estimationService.js
// import OpenAI from 'openai'; // npm install openai

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY || process.env.GROK_API_KEY, // Support both
// });

// // ==================== TRADITIONAL ESTIMATION ====================
// export const calculateEstimation = (data) => {
//   const {
//     features = 0,
//     developers = 1,
//     complexity = "medium",
//     projectType = "web",
//     teamExperience = "mid",
//     deadlinePressure = "normal"
//   } = data;

//   const numFeatures = Number(features);
//   const numDevelopers = Number(developers);

//   // Multipliers
//   const complexityMultiplier = { low: 1.0, medium: 1.5, high: 2.2 }[complexity] || 1.5;
//   const projectTypeMultiplier = {
//     web: 1.0, mobile: 1.35, desktop: 1.15, ai: 2.1,
//     blockchain: 2.6, fullstack: 1.4, cloud: 1.6
//   }[projectType] || 1.0;

//   const experienceMultiplier = { junior: 1.45, mid: 1.0, senior: 0.75 }[teamExperience] || 1.0;
//   const deadlineMultiplier = { low: 0.85, normal: 1.0, high: 1.4 }[deadlinePressure] || 1.0;

//   let baseEffort = numFeatures * complexityMultiplier;
//   let adjustedEffort = baseEffort * projectTypeMultiplier * experienceMultiplier * deadlineMultiplier;

//   // Simplified COCOMO
//   const kloc = numFeatures * 0.065; // ~65 LOC per feature (adjustable)
//   const cocomoEffort = 2.4 * Math.pow(kloc, 1.05);

//   const effort = Math.round(adjustedEffort * 10) / 10;
//   const scheduleMonths = Math.max(1, Math.ceil(effort / numDevelopers));
//   const cost = Math.round(effort * 6800); // $6800 per person-month

//   return {
//     simple: { effort, cost, schedule: `${scheduleMonths} Months` },
//     cocomo: {
//       effort: Math.round(cocomoEffort * 10) / 10,
//       cost: Math.round(cocomoEffort * 6800),
//       schedule: `${Math.max(1, Math.ceil(cocomoEffort / numDevelopers))} Months`,
//       kloc: Math.round(kloc * 100) / 100
//     },
//     final: {
//       effort,
//       cost,
//       schedule: `${scheduleMonths} Months`,
//       costFormatted: `$${cost.toLocaleString()}`
//     },
//     multipliers: { complexity: complexityMultiplier, projectType: projectTypeMultiplier, experience: experienceMultiplier, deadline: deadlineMultiplier }
//   };
// };

// export const estimateWithAI = async (description, inputs = {}) => {
//   try {
//     const prompt = `
// You are an expert software project estimation consultant.
// Project Description: ${description}

// Additional Context:
// - Developers: ${inputs.developers || "unknown"}
// - Team Experience: ${inputs.teamExperience || "mid"}
// - Expected Complexity: ${inputs.complexity || "medium"}

// Provide a professional estimation in valid JSON format only:
// {
//   "effort": number (person-months),
//   "cost": number (in USD),
//   "schedule": number (months),
//   "featuresBreakdown": array of strings,
//   "risks": array of strings,
//   "assumptions": array of strings,
//   "confidence": number (between 70-95)
// }
// `;

//     const response = await openai.chat.completions.create({
//       model: "gpt-4o-mini",           // Change to "grok-beta" or gemini if using other provider
//       messages: [{ role: "user", content: prompt }],
//       temperature: 0.7,
//       response_format: { type: "json_object" }
//     });

//     const aiResult = JSON.parse(response.choices[0].message.content);

//     return {
//       ai: {
//         effort: aiResult.effort,
//         cost: aiResult.cost,
//         schedule: `${aiResult.schedule} Months`,
//         featuresBreakdown: aiResult.featuresBreakdown || [],
//         risks: aiResult.risks || [],
//         assumptions: aiResult.assumptions || [],
//         confidence: aiResult.confidence || 75
//       },
//       final: {
//         effort: aiResult.effort,
//         cost: aiResult.cost,
//         schedule: `${aiResult.schedule} Months`
//       }
//     };

//   } catch (error) {
//     console.error("AI Estimation Error:", error);
//     throw new Error("AI estimation failed. Please try again or use Traditional mode.");
//   }
// };
// server/services/estimationService.js

// ==================== TRADITIONAL ESTIMATION ====================

// export const calculateEstimation = (data) => {
//   const {
//     features = 0,
//     developers = 1,
//     complexity = "medium",
//     projectType = "web",
//     teamExperience = "mid",
//     deadlinePressure = "normal"
//   } = data;

//   const numFeatures = Number(features);
//   const numDevelopers = Number(developers);

//   // Multipliers
//   const complexityMultiplier = { low: 1.0, medium: 1.5, high: 2.2 }[complexity] || 1.5;
//   const projectTypeMultiplier = {
//     web: 1.0, mobile: 1.35, desktop: 1.15, ai: 2.1,
//     blockchain: 2.6, fullstack: 1.4, cloud: 1.6
//   }[projectType] || 1.0;

//   const experienceMultiplier = { junior: 1.45, mid: 1.0, senior: 0.75 }[teamExperience] || 1.0;
//   const deadlineMultiplier = { low: 0.85, normal: 1.0, high: 1.4 }[deadlinePressure] || 1.0;

//   let baseEffort = numFeatures * complexityMultiplier;
//   let adjustedEffort = baseEffort * projectTypeMultiplier * experienceMultiplier * deadlineMultiplier;

//   // Simplified COCOMO
//   const kloc = numFeatures * 0.065;
//   const cocomoEffort = 2.4 * Math.pow(kloc, 1.05);

//   const effort = Math.round(adjustedEffort * 10) / 10;
//   const scheduleMonths = Math.max(1, Math.ceil(effort / numDevelopers));
//   const cost = Math.round(effort * 6800);

//   return {
//     simple: { effort, cost, schedule: `${scheduleMonths} Months` },
//     cocomo: {
//       effort: Math.round(cocomoEffort * 10) / 10,
//       cost: Math.round(cocomoEffort * 6800),
//       schedule: `${Math.max(1, Math.ceil(cocomoEffort / numDevelopers))} Months`,
//       kloc: Math.round(kloc * 100) / 100
//     },
//     final: {
//       effort,
//       cost,
//       schedule: `${scheduleMonths} Months`,
//       costFormatted: `$${cost.toLocaleString()}`
//     },
//     multipliers: {
//       complexity: complexityMultiplier,
//       projectType: projectTypeMultiplier,
//       experience: experienceMultiplier,
//       deadline: deadlineMultiplier
//     }
//   };
// };

// // ==================== AI ESTIMATION (Mock Version) ====================
// export const estimateWithAI = async (description, inputs = {}) => {
//   console.log("🔄 Using Mock AI Estimation for:", description?.substring(0, 60) + "...");

//   // You can make this more dynamic later based on description
//   const baseEffort = 15 + Math.floor(Math.random() * 12); // Random between 15-26

//   return {
//     ai: {
//       effort: baseEffort,
//       cost: baseEffort * 6800,
//       schedule: `${Math.max(3, Math.ceil(baseEffort / (inputs.developers || 4)))} Months`,
//       featuresBreakdown: [
//         "User Authentication & Role Management",
//         "Core Business Logic Implementation",
//         "Database Design & Optimization",
//         "Frontend UI/UX Development",
//         "API Development & Integration",
//         "Testing & Quality Assurance"
//       ],
//       risks: [
//         "Scope creep due to changing requirements",
//         "Integration challenges with third-party services"
//       ],
//       assumptions: [
//         "Modern tech stack will be used",
//         "Team will follow agile methodology",
//         "Requirements are well understood"
//       ],
//       confidence: 82
//     },
//     final: {
//       effort: baseEffort,
//       cost: baseEffort * 6800,
//       schedule: `${Math.max(3, Math.ceil(baseEffort / (inputs.developers || 4)))} Months`
//     }
//   };
// };
// // ==================== SIMILAR PROJECTS ====================
// export const findSimilarProjects = async (currentProject) => {
//   try {
//     const Project = (await import('../models/Project.js')).default;

//     const projects = await Project.find({
//       _id: { $ne: currentProject._id || null } // Exclude current project
//     }).sort({ createdAt: -1 }).limit(8);

//     // Simple similarity scoring
//     const scored = projects.map(project => {
//       let score = 0;

//       if (project.complexity === currentProject.complexity) score += 30;
//       if (project.teamExperience === currentProject.teamExperience) score += 25;
      
//       const devDiff = Math.abs((project.developers || 0) - (currentProject.developers || 0));
//       score += Math.max(0, 25 - devDiff * 5);

//       const featureDiff = Math.abs((project.features || 0) - (currentProject.features || 0));
//       score += Math.max(0, 20 - Math.floor(featureDiff / 5));

//       return { project, score };
//     });

//     return scored
//       .sort((a, b) => b.score - a.score)
//       .slice(0, 3)
//       .map(item => item.project);
//   } catch (error) {
//     console.error("Similar projects error:", error);
//     return [];
//   }
// };
// server/services/estimationService.js

// import OpenAI from 'openai';

// // Initialize OpenAI
// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY, // use env — never commit real keys
// });

// // ==================== TRADITIONAL ESTIMATION ====================
// export const calculateEstimation = (data) => {
//   const {
//     features = 0,
//     developers = 1,
//     complexity = "medium",
//     projectType = "web",
//     teamExperience = "mid",
//     deadlinePressure = "normal"
//   } = data;

//   const numFeatures = Number(features);
//   const numDevelopers = Number(developers);

//   // Multipliers
//   const complexityMultiplier = { low: 1.0, medium: 1.5, high: 2.2 }[complexity] || 1.5;
//   const projectTypeMultiplier = {
//     web: 1.0, mobile: 1.35, desktop: 1.15, ai: 2.1,
//     blockchain: 2.6, fullstack: 1.4, cloud: 1.6
//   }[projectType] || 1.0;

//   const experienceMultiplier = { junior: 1.45, mid: 1.0, senior: 0.75 }[teamExperience] || 1.0;
//   const deadlineMultiplier = { low: 0.85, normal: 1.0, high: 1.4 }[deadlinePressure] || 1.0;

//   let baseEffort = numFeatures * complexityMultiplier;
//   let adjustedEffort = baseEffort * projectTypeMultiplier * experienceMultiplier * deadlineMultiplier;

//   // Simplified COCOMO
//   const kloc = numFeatures * 0.065;
//   const cocomoEffort = 2.4 * Math.pow(kloc, 1.05);

//   const effort = Math.round(adjustedEffort * 10) / 10;
//   const scheduleMonths = Math.max(1, Math.ceil(effort / numDevelopers));
//   const cost = Math.round(effort * 6800);

//   return {
//     simple: { effort, cost, schedule: `${scheduleMonths} Months` },
//     cocomo: {
//       effort: Math.round(cocomoEffort * 10) / 10,
//       cost: Math.round(cocomoEffort * 6800),
//       schedule: `${Math.max(1, Math.ceil(cocomoEffort / numDevelopers))} Months`,
//       kloc: Math.round(kloc * 100) / 100
//     },
//     final: {
//       effort,
//       cost,
//       schedule: `${scheduleMonths} Months`,
//       costFormatted: `$${cost.toLocaleString()}`
//     },
//     multipliers: {
//       complexity: complexityMultiplier,
//       projectType: projectTypeMultiplier,
//       experience: experienceMultiplier,
//       deadline: deadlineMultiplier
//     }
//   };
// };

// // ==================== REAL AI ESTIMATION ====================
// export const estimateWithAI = async (description, inputs = {}) => {
//   try {
//     const prompt = `
// You are an expert software cost estimation consultant with deep knowledge of COCOMO, Desharnais dataset, and industry benchmarks.

// Project Description: ${description}

// Additional Context:
// - Number of Developers: ${inputs.developers || "Not specified"}
// - Team Experience Level: ${inputs.teamExperience || "mid"}
// - Expected Complexity: ${inputs.complexity || "medium"}

// Estimate this project professionally. Return **only valid JSON** with this exact structure:
// {
//   "effort": number (in person-months),
//   "cost": number (in USD, assuming $6800 per person-month),
//   "schedule": number (in months),
//   "featuresBreakdown": array of 5-8 main features,
//   "risks": array of 3-5 main risks,
//   "assumptions": array of 3-5 key assumptions,
//   "confidence": number (between 65-95)
// }
// `;

//     const response = await openai.chat.completions.create({
//       model: "gpt-4o-mini",        // You can change to "gpt-4o" for better quality (more expensive)
//       messages: [{ role: "user", content: prompt }],
//       temperature: 0.65,
//       response_format: { type: "json_object" }
//     });

//     const aiResult = JSON.parse(response.choices[0].message.content);

//     return {
//       ai: {
//         effort: aiResult.effort,
//         cost: aiResult.cost,
//         schedule: `${aiResult.schedule} Months`,
//         featuresBreakdown: aiResult.featuresBreakdown || [],
//         risks: aiResult.risks || [],
//         assumptions: aiResult.assumptions || [],
//         confidence: aiResult.confidence || 78
//       },
//       final: {
//         effort: aiResult.effort,
//         cost: aiResult.cost,
//         schedule: `${aiResult.schedule} Months`
//       }
//     };

//   } catch (error) {
//     console.error("AI Estimation Error:", error);
//     throw new Error("AI estimation failed. Please try Traditional mode or check your API key.");
//   }
// };

// // server/services/estimationService.js
// import OpenAI from "openai";

// /** Groq uses an OpenAI-compatible API; keys usually start with gsk_. */
// const DEFAULT_GROQ_BASE = "https://api.groq.com/openai/v1";
// const DEFAULT_GROQ_MODEL = "llama-3.3-70b-versatile";

// function createLLMClient() {
//   const apiKey = (process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY || "").trim();
//   const baseURL = (
//     process.env.LLM_BASE_URL ||
//     process.env.OPENAI_BASE_URL ||
//     process.env.GROQ_BASE_URL ||
//     DEFAULT_GROQ_BASE
//   ).replace(/\/$/, "");

//   if (!apiKey) {
//     return null;
//   }

//   return new OpenAI({ apiKey, baseURL });
// }

// /**
//  * Lazy-init: `server.js` calls `dotenv.config()` after imports, so env vars are not
//  * available while this module first loads. We build the client on first AI request.
//  */
// let llmSingleton = undefined;

// function getLlmClient() {
//   if (llmSingleton === undefined) {
//     llmSingleton = createLLMClient();
//   }
//   return llmSingleton;
// }

// function getChatModel() {
//   const usingOpenAIHost = process.env.OPENAI_BASE_URL?.includes("api.openai.com");
//   if (usingOpenAIHost) {
//     return process.env.OPENAI_MODEL || "gpt-4o-mini";
//   }
//   return process.env.GROQ_MODEL || process.env.LLM_MODEL || DEFAULT_GROQ_MODEL;
// }

// /** Same basis as `calculateEstimation` so AI and traditional results are comparable. */
// const PERSON_MONTH_USD = () => Number(process.env.PERSON_MONTH_USD) || 6800;

// function finitePositive(n, fallback) {
//   const x = Number(n);
//   if (!Number.isFinite(x) || x <= 0) return fallback;
//   return x;
// }

// /**
//  * LLMs often return incompatible effort / cost / calendar months.
//  * We reconcile so: cost = effort × rate, schedule = ceil(effort / devs),
//  * and effort cannot wildly exceed both implied-by-cost and team×calendar.
//  */
// function reconcileAiEffortPm({ effortRaw, costRaw, scheduleRaw, developers }) {
//   const d = Math.max(1, finitePositive(developers, 1));
//   const rate = PERSON_MONTH_USD();

//   let effort = finitePositive(effortRaw, NaN);
//   const cost = finitePositive(costRaw, NaN);
//   const sched = finitePositive(scheduleRaw, NaN);
//   const fromCost = finitePositive(cost, NaN) ? cost / rate : NaN;
//   const calendarPm = finitePositive(sched, NaN) ? d * sched : NaN;

//   if (!Number.isFinite(effort)) {
//     effort = Number.isFinite(fromCost) ? fromCost : 10;
//   }

//   const impossibleVsCalendar =
//     Number.isFinite(calendarPm) && calendarPm > 0 && effort > calendarPm * 3;

//   if (impossibleVsCalendar) {
//     const anchors = [effort, calendarPm];
//     if (Number.isFinite(fromCost) && fromCost > 0) anchors.push(fromCost);
//     effort = Math.min(...anchors);
//   } else if (
//     Number.isFinite(fromCost) &&
//     fromCost > 0 &&
//     effort > fromCost * 4 &&
//     effort > d * 36
//   ) {
//     // Huge effort vs cost (e.g. "2400 PM" vs $120k) with no calendar contradiction
//     effort = fromCost;
//   }

//   const maxPm = d * (Number(process.env.AI_MAX_CALENDAR_MONTHS) || 120);
//   effort = Math.min(effort, maxPm);
//   effort = Math.max(0.5, Math.round(effort * 10) / 10);

//   const scheduleMonths = Math.max(1, Math.ceil(effort / d));
//   const finalCost = Math.round(effort * rate);

//   return { effort, scheduleMonths, finalCost };
// }

// /** COCOMO 81 intermediate model: nominal effort = a × KLOC^b (mode-specific). */
// const COCOMO_MODES = {
//   organic: { a: 2.4, b: 1.05, label: "Organic" },
//   "semi-detached": { a: 3.0, b: 1.12, label: "Semi-detached" },
//   embedded: { a: 3.6, b: 1.2, label: "Embedded" },
// };

// function normalizeDevelopmentMode(mode) {
//   const m = String(mode || "organic").toLowerCase().replace(/\s+/g, "-");
//   if (m === "semi-detached" || m === "semidetached") return "semi-detached";
//   if (m === "embedded") return "embedded";
//   return "organic";
// }

// // ==================== TRADITIONAL ESTIMATION ====================
// export const calculateEstimation = (data) => {
//   const {
//     features = 0,
//     developers = 1,
//     complexity = "medium",
//     projectType = "web",
//     teamExperience = "mid",
//     deadlinePressure = "normal",
//     developmentMode: developmentModeRaw,
//   } = data;

//   const numFeatures = Number(features);
//   const numDevelopers = Number(developers);

//   const complexityMultiplier = { low: 1.0, medium: 1.5, high: 2.2 }[complexity] || 1.5;
//   const projectTypeMultiplier = {
//     web: 1.0, mobile: 1.35, desktop: 1.15, ai: 2.1,
//     blockchain: 2.6, fullstack: 1.4, cloud: 1.6
//   }[projectType] || 1.0;

//   const experienceMultiplier = { junior: 1.45, mid: 1.0, senior: 0.75 }[teamExperience] || 1.0;
//   const deadlineMultiplier = { low: 0.85, normal: 1.0, high: 1.4 }[deadlinePressure] || 1.0;

//   let baseEffort = numFeatures * complexityMultiplier;
//   let adjustedEffort = baseEffort * projectTypeMultiplier * experienceMultiplier * deadlineMultiplier;

//   const kloc = numFeatures * 0.065;
//   const developmentMode = normalizeDevelopmentMode(developmentModeRaw);
//   const { a, b, label: modeLabel } = COCOMO_MODES[developmentMode] || COCOMO_MODES.organic;

//   /** Nominal COCOMO effort from size only (no EAF). */
//   const cocomoNominalEffort = a * Math.pow(Math.max(kloc, 1e-6), b);

//   /**
//    * Intermediate COCOMO (simplified EAF): same composite driver product as the simple model,
//    * applied to nominal COCOMO effort (team, complexity, deadline, domain).
//    */
//   const eafProduct =
//     complexityMultiplier *
//     projectTypeMultiplier *
//     experienceMultiplier *
//     deadlineMultiplier;

//   const cocomoEffortAdjusted = Math.round(cocomoNominalEffort * eafProduct * 10) / 10;
//   const nominalRounded = Math.round(cocomoNominalEffort * 10) / 10;
//   const eafRounded = Math.round(eafProduct * 1000) / 1000;

//   const effort = Math.round(adjustedEffort * 10) / 10;
//   const scheduleMonths = Math.max(1, Math.ceil(effort / numDevelopers));
//   const rate = PERSON_MONTH_USD();
//   const cost = Math.round(effort * rate);

//   const cocomoScheduleMonths = Math.max(1, Math.ceil(cocomoEffortAdjusted / numDevelopers));

//   return {
//     simple: { effort, cost, schedule: `${scheduleMonths} Months` },
//     cocomo: {
//       developmentMode,
//       modeLabel,
//       nominalEffort: nominalRounded,
//       eafProduct: eafRounded,
//       effort: cocomoEffortAdjusted,
//       cost: Math.round(cocomoEffortAdjusted * rate),
//       schedule: `${cocomoScheduleMonths} Months`,
//       kloc: Math.round(kloc * 100) / 100,
//     },
//     final: {
//       effort,
//       cost,
//       schedule: `${scheduleMonths} Months`,
//     },
//     multipliers: {
//       complexity: complexityMultiplier,
//       projectType: projectTypeMultiplier,
//       experience: experienceMultiplier,
//       deadline: deadlineMultiplier,
//     },
//   };
// };

// // ==================== REAL AI ESTIMATION ====================
// export const estimateWithAI = async (description, inputs = {}) => {
//   try {
//     const llm = getLlmClient();
//     if (!llm) {
//       throw new Error(
//         "Missing API key: set GROQ_API_KEY or OPENAI_API_KEY in server/.env (never commit keys to source code)."
//       );
//     }

//     const model = getChatModel();
//     const developers = Math.max(1, Number(inputs.developers) || 1);
//     const rate = PERSON_MONTH_USD();
//     console.log("🤖 AI estimation via LLM:", model);

//     const prompt = `
// You are an expert software project estimation consultant.

// Definitions (critical):
// - "effort" = total person-months of engineering work for the described scope (one person-month ≈ one full-time developer for one calendar month).
// - "suggestedCalendarMonths" = how long you believe the project will take on the calendar with the given team size (integer ≥ 1). It should be roughly consistent with effort ÷ team size (same order of magnitude; parallelization is imperfect so calendar may be a bit longer than effort ÷ developers).
// - "ballparkCostUsd" = rough total labor budget in USD you believe matches your effort story (use ${rate} USD per person-month as the industry baseline for this exercise).

// Project description:
// ${description}

// Inputs:
// - Developers (FTE): ${developers}
// - Team experience: ${inputs.teamExperience || "mid"}
// - Expected complexity (user): ${inputs.complexity || "medium"}

// Return only valid JSON with this exact shape:
// {
//   "effort": number,
//   "suggestedCalendarMonths": number,
//   "ballparkCostUsd": number,
//   "estimatedFeatureCount": number,
//   "featuresBreakdown": string[],
//   "risks": string[],
//   "assumptions": string[],
//   "confidence": number
// }

// Rules:
// - estimatedFeatureCount: your best guess of discrete user-facing features / major capabilities.
// - confidence: integer 70–95.
// - Keep numbers realistic for the description (avoid placeholder magnitudes).
// `;

//     const response = await llm.chat.completions.create({
//       model,
//       messages: [{ role: "user", content: prompt }],
//       temperature: 0.25,
//       response_format: { type: "json_object" }
//     });

//     const aiResult = JSON.parse(response.choices[0].message.content);

//     const { effort, scheduleMonths, finalCost } = reconcileAiEffortPm({
//       effortRaw: aiResult.effort,
//       costRaw: aiResult.ballparkCostUsd ?? aiResult.cost,
//       scheduleRaw: aiResult.suggestedCalendarMonths ?? aiResult.schedule,
//       developers
//     });

//     const estimatedFeatureCount = Math.max(
//       0,
//       Math.round(finitePositive(aiResult.estimatedFeatureCount, 0) || 0)
//     );

//     return {
//       ai: {
//         effort,
//         cost: finalCost,
//         schedule: `${scheduleMonths} Months`,
//         estimatedFeatureCount,
//         featuresBreakdown: Array.isArray(aiResult.featuresBreakdown)
//           ? aiResult.featuresBreakdown
//           : [],
//         risks: Array.isArray(aiResult.risks) ? aiResult.risks : [],
//         assumptions: Array.isArray(aiResult.assumptions) ? aiResult.assumptions : [],
//         confidence: Math.min(
//           95,
//           Math.max(70, Math.round(finitePositive(aiResult.confidence, 80) || 80))
//         )
//       },
//       final: {
//         effort,
//         cost: finalCost,
//         schedule: `${scheduleMonths} Months`
//       },
//       estimatedFeatureCount
//     };

//   } catch (error) {
//     console.error("LLM error:", error.message);
//     throw new Error("AI service failed: " + error.message);
//   }
// };

// // server/services/estimationServices.js
// import OpenAI from "openai";

// const PERSON_MONTH_USD = () => Number(process.env.PERSON_MONTH_USD) || 6800;

// const COCOMO_MODES = {
//   organic: { a: 2.4, b: 1.05, label: "Organic" },
//   "semi-detached": { a: 3.0, b: 1.12, label: "Semi-detached" },
//   embedded: { a: 3.6, b: 1.20, label: "Embedded" },
// };

// // 15 COCOMO Cost Drivers
// const COST_DRIVERS = {
//   rely: { name: "Required Reliability", values: { low: 0.88, nominal: 1.00, high: 1.15, veryhigh: 1.40 } },
//   data: { name: "Database Size", values: { low: 0.94, nominal: 1.00, high: 1.08, veryhigh: 1.16 } },
//   cplx: { name: "Product Complexity", values: { low: 0.85, nominal: 1.00, high: 1.17, veryhigh: 1.65 } },
//   time: { name: "Execution Time Constraint", values: { nominal: 1.00, high: 1.11, veryhigh: 1.30, extrahigh: 1.66 } },
//   stor: { name: "Main Storage Constraint", values: { nominal: 1.00, high: 1.06, veryhigh: 1.21, extrahigh: 1.56 } },
//   virt: { name: "Virtual Machine Volatility", values: { low: 0.87, nominal: 1.00, high: 1.15, veryhigh: 1.30 } },
//   turn: { name: "Computer Turnaround Time", values: { low: 0.87, nominal: 1.00, high: 1.07, veryhigh: 1.15 } },
//   acap: { name: "Analyst Capability", values: { verylow: 1.46, low: 1.19, nominal: 1.00, high: 0.86, veryhigh: 0.71 } },
//   pcap: { name: "Programmer Capability", values: { verylow: 1.42, low: 1.17, nominal: 1.00, high: 0.86, veryhigh: 0.70 } },
//   aexp: { name: "Application Experience", values: { verylow: 1.29, low: 1.13, nominal: 1.00, high: 0.91, veryhigh: 0.82 } },
//   pexp: { name: "Platform Experience", values: { verylow: 1.42, low: 1.17, nominal: 1.00, high: 0.86, veryhigh: 0.70 } },
//   ltex: { name: "Language & Tool Experience", values: { verylow: 1.34, low: 1.13, nominal: 1.00, high: 0.91, veryhigh: 0.82 } },
//   modp: { name: "Modern Programming Practices", values: { verylow: 1.24, low: 1.10, nominal: 1.00, high: 0.91, veryhigh: 0.82 } },
//   tool: { name: "Use of Software Tools", values: { verylow: 1.24, low: 1.10, nominal: 1.00, high: 0.91, veryhigh: 0.83 } },
//   sced: { name: "Schedule Pressure", values: { verylow: 1.23, low: 1.08, nominal: 1.00, high: 1.04, veryhigh: 1.10 } },
// };

// function getDriverMultiplier(driver, level = "nominal") {
//   const d = COST_DRIVERS[driver];
//   if (!d) return 1.0;
//   const key = String(level).toLowerCase().replace(/\s+/g, "");
//   return d.values[key] || 1.0;
// }

// function finitePositive(n, fallback = 1) {
//   const x = Number(n);
//   return Number.isFinite(x) && x > 0 ? x : fallback;
// }

// function normalizeDevelopmentMode(mode) {
//   const m = String(mode || "organic").toLowerCase().replace(/\s+/g, "-");
//   if (m.includes("semi")) return "semi-detached";
//   if (m.includes("embed")) return "embedded";
//   return "organic";
// }

// // ====================== COCOMO ======================
// function calculateCOCOMO(features, developers, complexity, projectType, teamExperience, deadlinePressure, developmentModeRaw) {
//   const numFeatures = finitePositive(features, 10);
//   const kloc = Math.max(0.5, numFeatures * 0.085);

//   const modeKey = normalizeDevelopmentMode(developmentModeRaw);
//   const { a, b, label: modeLabel } = COCOMO_MODES[modeKey] || COCOMO_MODES.organic;

//   const basicEffort = a * Math.pow(kloc, b);

//   const eaf = 
//     getDriverMultiplier("rely", "high") *
//     getDriverMultiplier("data", complexity === "high" ? "high" : "nominal") *
//     getDriverMultiplier("cplx", complexity) *
//     getDriverMultiplier("time", "nominal") *
//     getDriverMultiplier("stor", "nominal") *
//     getDriverMultiplier("virt", "nominal") *
//     getDriverMultiplier("turn", "nominal") *
//     getDriverMultiplier("acap", teamExperience) *
//     getDriverMultiplier("pcap", teamExperience) *
//     getDriverMultiplier("aexp", "nominal") *
//     getDriverMultiplier("pexp", teamExperience) *
//     getDriverMultiplier("ltex", teamExperience) *
//     getDriverMultiplier("modp", "high") *
//     getDriverMultiplier("tool", "high") *
//     getDriverMultiplier("sced", deadlinePressure);

//   const intermediateEffort = basicEffort * eaf;

//   const basicSchedule = 2.5 * Math.pow(Math.max(basicEffort, 1), 0.38);
//   const intermediateSchedule = 2.5 * Math.pow(Math.max(intermediateEffort, 1), 0.38);

//   const rate = PERSON_MONTH_USD();

//   return {
//     basic: {
//       effort: Math.round(basicEffort * 10) / 10,
//       cost: Math.round(basicEffort * rate),
//       schedule: `${Math.ceil(basicSchedule)} Months`,
//       kloc: Math.round(kloc * 100) / 100,
//     },
//     intermediate: {
//       effort: Math.round(intermediateEffort * 10) / 10,
//       cost: Math.round(intermediateEffort * rate),
//       schedule: `${Math.ceil(intermediateSchedule)} Months`,
//       eaf: Math.round(eaf * 100) / 100,
//       modeLabel,
//       developmentMode: modeKey,
//       kloc: Math.round(kloc * 100) / 100,
//     }
//   };
// }

// function calculateSimpleModel(features, developers, complexity, projectType, teamExperience, deadlinePressure) {
//   const numFeatures = finitePositive(features, 10);
//   const numDevs = finitePositive(developers, 1);

//   const complexityMult = { low: 1.0, medium: 1.5, high: 2.2 }[complexity] || 1.5;
//   const typeMult = { web: 1.0, mobile: 1.35, ai: 2.1, blockchain: 2.6, fullstack: 1.4 }[projectType] || 1.0;
//   const expMult = { junior: 1.45, mid: 1.0, senior: 0.75 }[teamExperience] || 1.0;
//   const deadlineMult = { low: 0.85, normal: 1.0, high: 1.4 }[deadlinePressure] || 1.0;

//   const effort = numFeatures * complexityMult * typeMult * expMult * deadlineMult;
//   const scheduleMonths = Math.max(1, Math.ceil(effort / numDevs));
//   const rate = PERSON_MONTH_USD();

//   return {
//     effort: Math.round(effort * 10) / 10,
//     cost: Math.round(effort * rate),
//     schedule: `${scheduleMonths} Months`
//   };
// };

// export const calculateEstimation = (data) => {
//   const {
//     features = 0,
//     developers = 1,
//     complexity = "medium",
//     projectType = "web",
//     teamExperience = "mid",
//     deadlinePressure = "normal",
//     developmentMode,
//   } = data;

//   const simple = calculateSimpleModel(features, developers, complexity, projectType, teamExperience, deadlinePressure);
//   const cocomo = calculateCOCOMO(features, developers, complexity, projectType, teamExperience, deadlinePressure, developmentMode);

//   return {
//     simple,
//     cocomo,
//     final: simple,
//   };
// };

// // ====================== AI HELPERS ======================
// let llmSingleton = null;

// function getLlmClient() {
//   if (!llmSingleton) {
//     const apiKey = process.env.GROQ_API_KEY || process.env.OPENAI_API_KEY;
//     const baseURL = process.env.GROQ_BASE_URL || "https://api.groq.com/openai/v1";
//     llmSingleton = new OpenAI({ apiKey, baseURL });
//   }
//   return llmSingleton;
// }

// function getChatModel() {
//   return process.env.GROQ_MODEL || "llama-3.3-70b-versatile";
// }

// function reconcileAiEffortPm({ effortRaw, costRaw, scheduleRaw, developers }) {
//   const d = Math.max(1, finitePositive(developers, 1));
//   const rate = PERSON_MONTH_USD();
//   let effort = finitePositive(effortRaw, 15);
//   const scheduleMonths = Math.max(1, Math.ceil(effort / d));
//   const finalCost = Math.round(effort * rate);

//   return { effort, scheduleMonths, finalCost };
// }

// // ====================== AI ESTIMATION ======================
// export const estimateWithAI = async (description, inputs = {}) => {
//   try {
//     const llm = getLlmClient();
//     if (!llm) throw new Error("LLM API key not configured");

//     console.log("🤖 AI Estimation called");
//     // Placeholder for now - you can put your full AI logic later
//     return {
//       ai: { effort: 18, cost: 122400, schedule: "5 Months", confidence: 78 },
//       final: { effort: 18, cost: 122400, schedule: "5 Months" }
//     };
//   } catch (error) {
//     console.error("AI Error:", error.message);
//     throw error;
//   }
// };
// server/services/estimationServices.js
import OpenAI from "openai";

const PERSON_MONTH_USD = () => Number(process.env.PERSON_MONTH_USD) || 6800;

const COCOMO_MODES = {
  organic: { a: 2.4, b: 1.05, label: "Organic" },
  "semi-detached": { a: 3.0, b: 1.12, label: "Semi-detached" },
  embedded: { a: 3.6, b: 1.20, label: "Embedded" },
};

// ====================== 15 COCOMO 81 COST DRIVERS ======================
const COST_DRIVERS = {
  rely: { name: "Required Reliability", values: { low: 0.88, nominal: 1.00, high: 1.15, veryhigh: 1.40 } },
  data: { name: "Database Size", values: { low: 0.94, nominal: 1.00, high: 1.08, veryhigh: 1.16 } },
  cplx: { name: "Product Complexity", values: { low: 0.85, nominal: 1.00, high: 1.17, veryhigh: 1.65 } },
  time: { name: "Execution Time Constraint", values: { nominal: 1.00, high: 1.11, veryhigh: 1.30, extrahigh: 1.66 } },
  stor: { name: "Main Storage Constraint", values: { nominal: 1.00, high: 1.06, veryhigh: 1.21, extrahigh: 1.56 } },
  virt: { name: "Virtual Machine Volatility", values: { low: 0.87, nominal: 1.00, high: 1.15, veryhigh: 1.30 } },
  turn: { name: "Computer Turnaround Time", values: { low: 0.87, nominal: 1.00, high: 1.07, veryhigh: 1.15 } },
  acap: { name: "Analyst Capability", values: { verylow: 1.46, low: 1.19, nominal: 1.00, high: 0.86, veryhigh: 0.71 } },
  pcap: { name: "Programmer Capability", values: { verylow: 1.42, low: 1.17, nominal: 1.00, high: 0.86, veryhigh: 0.70 } },
  aexp: { name: "Application Experience", values: { verylow: 1.29, low: 1.13, nominal: 1.00, high: 0.91, veryhigh: 0.82 } },
  pexp: { name: "Platform Experience", values: { verylow: 1.42, low: 1.17, nominal: 1.00, high: 0.86, veryhigh: 0.70 } },
  ltex: { name: "Language & Tool Experience", values: { verylow: 1.34, low: 1.13, nominal: 1.00, high: 0.91, veryhigh: 0.82 } },
  modp: { name: "Modern Programming Practices", values: { verylow: 1.24, low: 1.10, nominal: 1.00, high: 0.91, veryhigh: 0.82 } },
  tool: { name: "Use of Software Tools", values: { verylow: 1.24, low: 1.10, nominal: 1.00, high: 0.91, veryhigh: 0.83 } },
  sced: { name: "Schedule Pressure", values: { verylow: 1.23, low: 1.08, nominal: 1.00, high: 1.04, veryhigh: 1.10 } },
};

function getDriverMultiplier(driver, level = "nominal") {
  const d = COST_DRIVERS[driver];
  if (!d) return 1.0;
  const key = String(level).toLowerCase().replace(/\s+/g, "");
  return d.values[key] || 1.0;
}

function finitePositive(n, fallback = 1) {
  const x = Number(n);
  return Number.isFinite(x) && x > 0 ? x : fallback;
}

function normalizeDevelopmentMode(mode) {
  const m = String(mode || "organic").toLowerCase().replace(/\s+/g, "-");
  if (m.includes("semi")) return "semi-detached";
  if (m.includes("embed")) return "embedded";
  return "organic";
}

// 15 COCOMO 81 cost drivers (used to build EAF + the applied-driver breakdown).
const COST_DRIVER_KEYS = [
  "rely",
  "data",
  "cplx",
  "time",
  "stor",
  "virt",
  "turn",
  "acap",
  "pcap",
  "aexp",
  "pexp",
  "ltex",
  "modp",
  "tool",
  "sced",
];

const DEFAULT_COST_DRIVER_LEVEL = "nominal";

function computeCostDriverBreakdown(costDrivers = {}) {
  let eafRaw = 1;
  const costDriversApplied = [];

  for (const key of COST_DRIVER_KEYS) {
    const level = costDrivers?.[key] ?? DEFAULT_COST_DRIVER_LEVEL;
    const multiplier = getDriverMultiplier(key, level);
    eafRaw *= multiplier;

    costDriversApplied.push({
      key,
      name: COST_DRIVERS?.[key]?.name || key,
      level,
      multiplier: Math.round(multiplier * 1000) / 1000,
    });
  }

  return { eafRaw, costDriversApplied };
}

// ====================== COCOMO CALCULATION ======================
function calculateCOCOMO(
  features,
  developers,
  complexity,
  projectType,
  teamExperience,
  deadlinePressure,
  developmentModeRaw,
  costDrivers = {}
) {
  const numFeatures = finitePositive(features, 10);
  const kloc = Math.max(0.5, numFeatures * 0.085);

  const modeKey = normalizeDevelopmentMode(developmentModeRaw);
  const { a, b, label: modeLabel } = COCOMO_MODES[modeKey];

  const basicEffort = a * Math.pow(kloc, b);

  const { eafRaw, costDriversApplied } = computeCostDriverBreakdown(costDrivers);
  const eaf = Math.round(eafRaw * 100) / 100;

  const intermediateEffort = basicEffort * eafRaw;

  const basicSchedule = 2.5 * Math.pow(Math.max(basicEffort, 1), 0.38);
  const intermediateSchedule = 2.5 * Math.pow(Math.max(intermediateEffort, 1), 0.38);

  const rate = PERSON_MONTH_USD();

  return {
    basic: {
      effort: Math.round(basicEffort * 10) / 10,
      cost: Math.round(basicEffort * rate),
      schedule: `${Math.ceil(basicSchedule)} Months`,
      kloc: Math.round(kloc * 100) / 100,
    },
    intermediate: {
      effort: Math.round(intermediateEffort * 10) / 10,
      cost: Math.round(intermediateEffort * rate),
      schedule: `${Math.ceil(intermediateSchedule)} Months`,
      eaf,
      modeLabel,
      developmentMode: modeKey,
      kloc: Math.round(kloc * 100) / 100,
      costDriversApplied,
    }
  };
}

// ====================== SIMPLE MODEL ======================
function calculateSimpleModel(features, developers, complexity, projectType, teamExperience, deadlinePressure) {
  const numFeatures = finitePositive(features, 10);
  const numDevs = finitePositive(developers, 1);

  const complexityMult = { low: 1.0, medium: 1.5, high: 2.2 }[complexity] || 1.5;
  const typeMult = { web: 1.0, mobile: 1.35, ai: 2.1, blockchain: 2.6, fullstack: 1.4 }[projectType] || 1.0;
  const expMult = { junior: 1.45, mid: 1.0, senior: 0.75 }[teamExperience] || 1.0;
  const deadlineMult = { low: 0.85, normal: 1.0, high: 1.4 }[deadlinePressure] || 1.0;

  const effort = numFeatures * complexityMult * typeMult * expMult * deadlineMult;
  const scheduleMonths = Math.max(1, Math.ceil(effort / numDevs));
  const rate = PERSON_MONTH_USD();

  return {
    effort: Math.round(effort * 10) / 10,
    cost: Math.round(effort * rate),
    schedule: `${scheduleMonths} Months`
  };
};

export const calculateEstimation = (data) => {
  const {
    features = 0,
    developers = 1,
    complexity = "medium",
    projectType = "web",
    teamExperience = "mid",
    deadlinePressure = "normal",
    developmentMode,
    costDrivers = {},
  } = data;

  const simple = calculateSimpleModel(features, developers, complexity, projectType, teamExperience, deadlinePressure);
  const cocomo = calculateCOCOMO(
    features,
    developers,
    complexity,
    projectType,
    teamExperience,
    deadlinePressure,
    developmentMode,
    costDrivers
  );

  return {
    simple,
    cocomo,
    final: simple,
  };
};

// ====================== AI ESTIMATION (Keep your original) ======================
export const estimateWithAI = async (description, inputs = {}) => {
  try {
    const llm = getLlmClient();
    if (!llm) {
      throw new Error(
        "Missing API key: set GROQ_API_KEY or OPENAI_API_KEY in server/.env (never commit keys to source code)."
      );
    }

    const model = getChatModel();
    const developers = Math.max(1, Number(inputs.developers) || 1);
    const rate = PERSON_MONTH_USD();
    console.log("🤖 AI estimation via LLM:", model);

    const prompt = `
You are an expert software project estimation consultant.

Definitions (critical):
- "effort" = total person-months of engineering work for the described scope (one person-month ≈ one full-time developer for one calendar month).
- "suggestedCalendarMonths" = how long you believe the project will take on the calendar with the given team size (integer ≥ 1). It should be roughly consistent with effort ÷ team size (same order of magnitude; parallelization is imperfect so calendar may be a bit longer than effort ÷ developers).
- "ballparkCostUsd" = rough total labor budget in USD you believe matches your effort story (use ${rate} USD per person-month as the industry baseline for this exercise).

Project description:
${description}

Inputs:
- Developers (FTE): ${developers}
- Team experience: ${inputs.teamExperience || "mid"}
- Expected complexity (user): ${inputs.complexity || "medium"}

Return only valid JSON with this exact shape:
{
  "effort": number,
  "suggestedCalendarMonths": number,
  "ballparkCostUsd": number,
  "estimatedFeatureCount": number,
  "featuresBreakdown": string[],
  "risks": string[],
  "assumptions": string[],
  "confidence": number
}

Rules:
- estimatedFeatureCount: your best guess of discrete user-facing features / major capabilities.
- confidence: integer 70–95.
- Keep numbers realistic for the description (avoid placeholder magnitudes).
`;

    const response = await llm.chat.completions.create({
      model,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.25,
      response_format: { type: "json_object" }
    });

    const aiResult = JSON.parse(response.choices[0].message.content);

    const { effort, scheduleMonths, finalCost } = reconcileAiEffortPm({
      effortRaw: aiResult.effort,
      costRaw: aiResult.ballparkCostUsd ?? aiResult.cost,
      scheduleRaw: aiResult.suggestedCalendarMonths ?? aiResult.schedule,
      developers
    });

    const estimatedFeatureCount = Math.max(
      0,
      Math.round(finitePositive(aiResult.estimatedFeatureCount, 0) || 0)
    );

    return {
      ai: {
        effort,
        cost: finalCost,
        schedule: `${scheduleMonths} Months`,
        estimatedFeatureCount,
        featuresBreakdown: Array.isArray(aiResult.featuresBreakdown)
          ? aiResult.featuresBreakdown
          : [],
        risks: Array.isArray(aiResult.risks) ? aiResult.risks : [],
        assumptions: Array.isArray(aiResult.assumptions) ? aiResult.assumptions : [],
        confidence: Math.min(
          95,
          Math.max(70, Math.round(finitePositive(aiResult.confidence, 80) || 80))
        )
      },
      final: {
        effort,
        cost: finalCost,
        schedule: `${scheduleMonths} Months`
      },
      estimatedFeatureCount
    };

  } catch (error) {
    console.error("LLM error:", error.message);
    throw new Error("AI service failed: " + error.message);
  }
};