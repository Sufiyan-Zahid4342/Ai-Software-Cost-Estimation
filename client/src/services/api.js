// client/src/services/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Estimation API
export const estimateProject = async (data) => {
  const response = await API.post("/estimate", data);
  return response.data;
};

export const getSimilarProjects = async (projectId) => {
  const response = await API.get(`/similar/${projectId}`);
  return response.data;
};

// Get All Projects (for History)
export const getProjects = async () => {
  const response = await API.get("/projects");
  return response.data;
};

// Get Dashboard Stats
export const getStats = async () => {
  const response = await API.get("/projects/stats");
  return response.data;
};

// Get Analytics Data (for charts)
export const getChartData = async () => {
  const response = await API.get("/projects/chart");
  return response.data;
};

export default API;