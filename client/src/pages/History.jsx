// client/src/pages/History.jsx
import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import ProjectCard from "../components/cards/ProjectCard";
import { getProjects } from "../services/api";

const History = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        // Handle both old and new API response formats
        setProjects(Array.isArray(data) ? data : data.projects || []);
      } catch (err) {
        setError(err.message || "Failed to load history");
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">Project History</h1>
        <p className="text-slate-400 mt-2">All your previous estimations</p>
      </div>

      {error && (
        <div className="bg-red-900/30 border border-red-700 text-red-400 p-4 rounded-xl mb-6">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-slate-400">Loading projects...</div>
      ) : projects.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center">
          <p className="text-slate-400 text-lg">
            No saved estimates yet.<br />
            Go to Estimation page and create your first project.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard 
              key={project._id} 
              project={project} 
            />
          ))}
        </div>
      )}
    </DashboardLayout>
  );
};

export default History;