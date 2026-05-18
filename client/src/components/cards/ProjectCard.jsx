// client/src/components/cards/ProjectCard.jsx
const ProjectCard = ({ project }) => {
  const cost = project.finalCost || project.estimatedCost || project.cost || 0;
  const effort = project.finalEffort || project.estimatedEffort || project.effort || 0;
  const schedule = project.finalSchedule || project.estimatedTime || project.schedule || project.time || "N/A";
  const projectName = project.projectType || project.name || "Untitled Project";
  const complexity = project.complexity || "medium";
  const createdDate = project.createdAt 
    ? new Date(project.createdAt).toLocaleDateString() 
    : "N/A";

  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-cyan-500 transition-all duration-300">
      <div className="flex justify-between items-start">
        <h2 className="text-2xl font-bold text-cyan-400 line-clamp-2">
          {projectName}
        </h2>
      <div className="flex flex-wrap gap-2 justify-end items-start max-w-[55%]">
        {project.projectTypeCategory === "ai" && (
          <span
            className="text-xs px-3 py-1 rounded-full shrink-0 bg-violet-500/20 text-violet-300 border border-violet-500/40"
            title="Estimates reconciled on the server for consistent cost, effort, and schedule"
          >
            AI (reconciled)
          </span>
        )}
        <span className={`text-xs px-3 py-1 rounded-full capitalize shrink-0
          ${complexity === 'high' ? 'bg-red-500/20 text-red-400' : 
            complexity === 'medium' ? 'bg-yellow-500/20 text-yellow-400' : 
            'bg-green-500/20 text-green-400'}`}>
          {complexity}
        </span>
      </div>
      </div>

      <div className="mt-6 space-y-4">
        {/* Cost */}
        <div>
          <p className="text-gray-400 text-sm">Estimated Cost</p>
          <p className="text-3xl font-bold text-white">
            ${Number(cost).toLocaleString()}
          </p>
        </div>

        {/* Effort & Schedule */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-400 text-sm">Effort</p>
            <p className="text-xl font-semibold text-orange-400">
              {effort} PM
            </p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Schedule</p>
            <p className="text-xl font-semibold text-green-400">
              {schedule}
            </p>
          </div>
        </div>

        {/* Developers & Features */}
        <div className="flex justify-between text-sm pt-4 border-t border-slate-700">
          <div className="text-gray-400">
            👥 <span className="text-white">{project.developers || '—'}</span> Developers
          </div>
          <div className="text-gray-400">
            📋 <span className="text-white">{project.features || '—'}</span> Features
          </div>
        </div>
      </div>

      <p className="text-xs text-slate-500 mt-6">
        Created on {createdDate}
      </p>
    </div>
  );
};

export default ProjectCard;