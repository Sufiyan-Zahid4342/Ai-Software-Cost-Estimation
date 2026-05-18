// // client/src/pages/Estimation.jsx
// import React, { useState } from 'react';
// import DashboardLayout from '../components/layout/DashboardLayout';
// import { estimateProject, getSimilarProjects } from '../services/api';

// const Estimation = () => {
//   const [activeTab, setActiveTab] = useState('traditional');

//   // Traditional Form
//   const [traditionalData, setTraditionalData] = useState({
//     projectTypeName: '',
//     features: '',
//     developers: '',
//     complexity: 'medium',
//     projectType: 'web',
//     teamExperience: 'mid',
//     deadlinePressure: 'normal',
//     developmentMode: 'organic',
//   });

//   // AI Form
//   const [aiData, setAiData] = useState({
//     projectTypeName: '',
//     description: '',
//     developers: '',
//     teamExperience: 'mid',
//     complexity: 'medium'
//   });

//   const [result, setResult] = useState(null);
//   const [similarProjects, setSimilarProjects] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleTraditionalChange = (e) => {
//     setTraditionalData({ ...traditionalData, [e.target.name]: e.target.value });
//   };

//   const handleAIChange = (e) => {
//     setAiData({ ...aiData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       const payload = activeTab === 'traditional'
//         ? {
//             ...traditionalData,
//             features: Number(traditionalData.features),
//             developers: Number(traditionalData.developers),
//             useAI: false
//           }
//         : {
//             projectTypeName: aiData.projectTypeName,
//             description: aiData.description,
//             developers: Number(aiData.developers),
//             teamExperience: aiData.teamExperience,
//             complexity: aiData.complexity,
//             useAI: true
//           };

//       const response = await estimateProject(payload);
//       setResult(response);

//       // Fetch similar projects
//       if (response.project?._id) {
//         try {
//           const similar = await getSimilarProjects(response.project._id);
//           setSimilarProjects(Array.isArray(similar) ? similar : []);
//         } catch (_) {}
//       }
//     } catch (err) {
//       setError(err.response?.data?.error || "Estimation failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <DashboardLayout>
//       <div className="max-w-7xl mx-auto px-6 py-8">
//         <h1 className="text-4xl font-bold mb-2 text-white">EstiMate AI</h1>
//         <p className="text-slate-400 mb-8">Professional Project Estimation System</p>

//         {/* Tabs */}
//         <div className="flex border-b border-slate-700 mb-8">
//           <button
//             onClick={() => setActiveTab('traditional')}
//             className={`px-8 py-4 font-medium text-lg ${activeTab === 'traditional'
//               ? 'border-b-4 border-cyan-500 text-cyan-400'
//               : 'text-slate-400 hover:text-slate-200'}`}
//           >
//             Traditional + COCOMO
//           </button>
//           <button
//             onClick={() => setActiveTab('ai')}
//             className={`px-8 py-4 font-medium text-lg ${activeTab === 'ai'
//               ? 'border-b-4 border-cyan-500 text-cyan-400'
//               : 'text-slate-400 hover:text-slate-200'}`}
//           >
//             🤖 AI Estimation
//           </button>
//         </div>

//         <div className="grid lg:grid-cols-2 gap-10">
//           {/* LEFT - INPUT FORM */}
//           <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl">
//             <h2 className="text-3xl font-bold mb-6 text-white">
//               {activeTab === 'ai' ? 'AI-Powered Estimation' : 'Traditional Estimation'}
//             </h2>

//             <form onSubmit={handleSubmit} className="space-y-6">
//               {activeTab === 'traditional' ? (
//                 <TraditionalForm data={traditionalData} onChange={handleTraditionalChange} />
//               ) : (
//                 <AIForm data={aiData} onChange={handleAIChange} />
//               )}

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-cyan-500 hover:bg-cyan-600 transition-all p-4 rounded-xl font-bold text-lg disabled:opacity-70"
//               >
//                 {loading ? 'Calculating...' : 'Generate Estimation'}
//               </button>
//             </form>
//           </div>

//           {/* RIGHT - RESULTS */}
//           <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl">
//             <h2 className="text-3xl font-bold mb-6 text-white">Estimation Results</h2>

//             {error && <p className="text-red-400 mb-4">{error}</p>}

//             {result ? (
//               <ResultsDisplay result={result} similarProjects={similarProjects} />
//             ) : (
//               <div className="h-[500px] flex items-center justify-center text-slate-500">
//                 Submit form to see results
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// /* ====================== Sub Components ====================== */

// const fieldLabelClass = 'block text-sm text-slate-400 mb-2';
// const fieldControlClass =
//   'w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none text-white';

// const TraditionalForm = ({ data, onChange }) => (
//   <div className="space-y-5">
//       <label htmlFor="traditional-features" className={fieldLabelClass}>
//         Project Name
//       </label>
//     <input
//       type="text"
//       name="projectTypeName"
//       placeholder="e.g. Project Starlink"
//       value={data.projectTypeName}
//       onChange={onChange}
//       className={fieldControlClass}
//     />

//     <div>
//       <label htmlFor="traditional-features" className={fieldLabelClass}>
//         Number of features
//       </label>
//       <input
//         id="traditional-features"
//         type="number"
//         name="features"
//         placeholder="e.g. 12"
//         value={data.features}
//         onChange={onChange}
//         required
//         min={0}
//         className={fieldControlClass}
//       />
//     </div>

//     <div>
//       <label htmlFor="traditional-developers" className={fieldLabelClass}>
//         Number of developers
//       </label>
//       <input
//         id="traditional-developers"
//         type="number"
//         name="developers"
//         placeholder="e.g. 4"
//         value={data.developers}
//         onChange={onChange}
//         required
//         min={1}
//         className={fieldControlClass}
//       />
//     </div>

//     <div>
//       <label htmlFor="traditional-cocomo-mode" className={fieldLabelClass}>
//         COCOMO development mode
//       </label>
//       <select
//         id="traditional-cocomo-mode"
//         name="developmentMode"
//         value={data.developmentMode}
//         onChange={onChange}
//         className={fieldControlClass}
//       >
//         <option value="organic">Organic (small teams, familiar environment)</option>
//         <option value="semi-detached">Semi-detached (mixed experience / constraints)</option>
//         <option value="embedded">Embedded (tight specs, unusual platforms)</option>
//       </select>
//       <p className="text-xs text-slate-500 mt-1.5">
//         Sets nominal COCOMO coefficients (a, b). EAF uses complexity, project type, team experience, and deadline (same drivers as the simple model).
//       </p>
//     </div>

//     <div className="grid grid-cols-2 gap-4">
//       <div>
//         <label htmlFor="traditional-complexity" className={fieldLabelClass}>
//           Complexity
//         </label>
//         <select
//           id="traditional-complexity"
//           name="complexity"
//           value={data.complexity}
//           onChange={onChange}
//           className={fieldControlClass}
//         >
//           <option value="low">Low</option>
//           <option value="medium">Medium</option>
//           <option value="high">High</option>
//         </select>
//       </div>

//       <div>
//         <label htmlFor="traditional-projectType" className={fieldLabelClass}>
//           Project type
//         </label>
//         <select
//           id="traditional-projectType"
//           name="projectType"
//           value={data.projectType}
//           onChange={onChange}
//           className={fieldControlClass}
//         >
//           <option value="web">Web application</option>
//           <option value="mobile">Mobile app</option>
//           <option value="ai">AI / ML</option>
//           <option value="blockchain">Blockchain</option>
//           <option value="fullstack">Full stack</option>
//         </select>
//       </div>
//     </div>

//     <div className="grid grid-cols-2 gap-4">
//       <div>
//         <label htmlFor="traditional-teamExperience" className={fieldLabelClass}>
//           Team experience
//         </label>
//         <select
//           id="traditional-teamExperience"
//           name="teamExperience"
//           value={data.teamExperience}
//           onChange={onChange}
//           className={fieldControlClass}
//         >
//           <option value="junior">Junior team</option>
//           <option value="mid">Mid level team</option>
//           <option value="senior">Senior team</option>
//         </select>
//       </div>

//       <div>
//         <label htmlFor="traditional-deadlinePressure" className={fieldLabelClass}>
//           Deadline pressure
//         </label>
//         <select
//           id="traditional-deadlinePressure"
//           name="deadlinePressure"
//           value={data.deadlinePressure}
//           onChange={onChange}
//           className={fieldControlClass}
//         >
//           <option value="low">Low pressure</option>
//           <option value="normal">Normal pressure</option>
//           <option value="high">High pressure</option>
//         </select>
//       </div>
//     </div>
//   </div>
// );

// const AIForm = ({ data, onChange }) => (
//   <div className="space-y-5">
//     <div>
//       <label htmlFor="ai-project-name" className={fieldLabelClass}>
//         Project name (optional)
//       </label>
//       <input
//         id="ai-project-name"
//         type="text"
//         name="projectTypeName"
//         placeholder="e.g. Customer portal redesign"
//         value={data.projectTypeName}
//         onChange={onChange}
//         className={fieldControlClass}
//       />
//     </div>

//     <div>
//       <label htmlFor="ai-description" className={fieldLabelClass}>
//         Project description
//       </label>
//       <textarea
//         id="ai-description"
//         name="description"
//         value={data.description}
//         onChange={onChange}
//         rows={8}
//         placeholder="Describe scope, tech stack, integrations, and constraints…"
//         className={`${fieldControlClass} resize-y`}
//         required
//       />
//     </div>

//     <div>
//       <label htmlFor="ai-developers" className={fieldLabelClass}>
//         Number of developers
//       </label>
//       <input
//         id="ai-developers"
//         type="number"
//         name="developers"
//         placeholder="e.g. 4"
//         value={data.developers}
//         onChange={onChange}
//         required
//         min={1}
//         className={fieldControlClass}
//       />
//     </div>

//     <div className="grid grid-cols-2 gap-4">
//       <div>
//         <label htmlFor="ai-teamExperience" className={fieldLabelClass}>
//           Team experience
//         </label>
//         <select
//           id="ai-teamExperience"
//           name="teamExperience"
//           value={data.teamExperience}
//           onChange={onChange}
//           className={fieldControlClass}
//         >
//           <option value="junior">Junior team</option>
//           <option value="mid">Mid level team</option>
//           <option value="senior">Senior team</option>
//         </select>
//       </div>

//       <div>
//         <label htmlFor="ai-complexity" className={fieldLabelClass}>
//           Expected complexity
//         </label>
//         <select
//           id="ai-complexity"
//           name="complexity"
//           value={data.complexity}
//           onChange={onChange}
//           className={fieldControlClass}
//         >
//           <option value="low">Low</option>
//           <option value="medium">Medium</option>
//           <option value="high">High</option>
//         </select>
//       </div>
//     </div>
//   </div>
// );

// const ResultsDisplay = ({ result, similarProjects }) => {
//   const { final, ai, simple, cocomo } = result;

//   return (
//     <div className="space-y-5">
//       {/* Main Result */}
//       <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
//         <h3 className="text-gray-400 mb-2">Final estimated cost (simple model)</h3>
//         <p className="text-5xl font-bold text-cyan-400">
//           ${final?.cost?.toLocaleString() || '0'}
//         </p>
//         <p className="text-slate-400 mt-2">
//           {final?.effort} person-months • {final?.schedule}
//         </p>
//       </div>

//       {/* Model comparison */}
//       <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
//         {simple && (
//           <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
//             <h4 className="text-slate-400 text-sm font-medium">Simple (feature-based)</h4>
//             <p className="text-2xl font-bold text-cyan-400 mt-1">${simple.cost?.toLocaleString()}</p>
//             <p className="text-xs text-slate-500 mt-1">{simple.effort} PM • {simple.schedule}</p>
//           </div>
//         )}

//         {cocomo && (
//           <div className="bg-slate-800 p-5 rounded-2xl border border-amber-500/30">
//             <h4 className="text-amber-400/90 text-sm font-medium">
//               COCOMO ({cocomo.modeLabel || cocomo.developmentMode || 'Organic'})
//             </h4>
//             <p className="text-2xl font-bold text-amber-300 mt-1">${cocomo.cost?.toLocaleString()}</p>
//             <p className="text-xs text-slate-400 mt-1">
//               {cocomo.effort} PM adj. • {cocomo.schedule}
//             </p>
//             <p className="text-xs text-slate-500 mt-2 border-t border-slate-700 pt-2">
//               Nominal {cocomo.nominalEffort} PM × EAF {cocomo.eafProduct} (KLOC {cocomo.kloc})
//             </p>
//           </div>
//         )}

//         {ai && (
//           <div className="bg-slate-800 p-5 rounded-2xl border border-cyan-700 sm:col-span-2 xl:col-span-1">
//             <h4 className="text-cyan-400 text-sm flex items-center gap-2 font-medium">
//               AI (reconciled)
//             </h4>
//             <p className="text-2xl font-bold text-cyan-400 mt-1">${ai.cost?.toLocaleString()}</p>
//             <p className="text-xs text-slate-400 mt-1">{ai.effort} PM • {ai.schedule}</p>
//             <p className="text-xs text-cyan-500/90 mt-1">Confidence: {ai.confidence}%</p>
//           </div>
//         )}
//       </div>

//       {/* Similar Projects */}
//       {similarProjects.length > 0 && (
//         <div className="mt-8">
//           <h3 className="text-lg font-semibold text-white mb-4">Similar Historical Projects</h3>
//           <div className="space-y-3">
//             {similarProjects.map((proj, i) => (
//               <div key={i} className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex justify-between items-center">
//                 <div>
//                   <p className="font-medium text-white">{proj.projectType}</p>
//                   <p className="text-sm text-slate-400">
//                     {proj.features} features • {proj.developers} devs
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-cyan-400 font-bold">
//                     ${ (proj.finalCost || proj.estimatedCost)?.toLocaleString() }
//                   </p>
//                   <p className="text-xs text-slate-400">{proj.finalSchedule || proj.estimatedTime}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Estimation;

// client/src/pages/Estimation.jsx
import React, { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { estimateProject, getSimilarProjects } from '../services/api';

const Estimation = () => {
  const [activeTab, setActiveTab] = useState('traditional');

  // Traditional Form
  const [traditionalData, setTraditionalData] = useState({
    projectTypeName: '',
    features: '',
    developers: '',
    complexity: 'medium',
    projectType: 'web',
    teamExperience: 'mid',
    deadlinePressure: 'normal',
    developmentMode: 'organic',
    // COCOMO 81 cost-driver levels (user-selectable; not hardcoded on the backend).
    costDrivers: {
      rely: 'nominal',
      data: 'nominal',
      cplx: 'nominal',
      time: 'nominal',
      stor: 'nominal',
      virt: 'nominal',
      turn: 'nominal',
      acap: 'nominal',
      pcap: 'nominal',
      aexp: 'nominal',
      pexp: 'nominal',
      ltex: 'nominal',
      modp: 'nominal',
      tool: 'nominal',
      sced: 'nominal',
    },
  });

  // AI Form
  const [aiData, setAiData] = useState({
    projectTypeName: '',
    description: '',
    developers: '',
    teamExperience: 'mid',
    complexity: 'medium'
  });

  const [result, setResult] = useState(null);
  const [similarProjects, setSimilarProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTraditionalChange = (e) => {
    const { name, value } = e.target;
    setTraditionalData((prev) => {
      if (name.startsWith('costDrivers.')) {
        const driverKey = name.replace('costDrivers.', '');
        return {
          ...prev,
          costDrivers: {
            ...prev.costDrivers,
            [driverKey]: value,
          },
        };
      }
      return { ...prev, [name]: value };
    });
  };

  const handleAIChange = (e) => {
    setAiData({ ...aiData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = activeTab === 'traditional'
        ? {
            ...traditionalData,
            features: Number(traditionalData.features),
            developers: Number(traditionalData.developers),
            useAI: false
          }
        : {
            projectTypeName: aiData.projectTypeName,
            description: aiData.description,
            developers: Number(aiData.developers),
            teamExperience: aiData.teamExperience,
            complexity: aiData.complexity,
            useAI: true
          };

      const response = await estimateProject(payload);
      setResult(response);

      if (response.project?._id) {
        try {
          const similar = await getSimilarProjects(response.project._id);
          setSimilarProjects(Array.isArray(similar) ? similar : []);
        } catch (_) {}
      }
    } catch (err) {
      setError(err.response?.data?.error || "Estimation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold mb-2 text-white">EstiMate AI</h1>
        <p className="text-slate-400 mb-8">Professional Project Estimation System</p>

        {/* Tabs */}
        <div className="flex border-b border-slate-700 mb-8">
          <button
            onClick={() => setActiveTab('traditional')}
            className={`px-8 py-4 font-medium text-lg ${activeTab === 'traditional'
              ? 'border-b-4 border-cyan-500 text-cyan-400'
              : 'text-slate-400 hover:text-slate-200'}`}
          >
            Traditional + COCOMO
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`px-8 py-4 font-medium text-lg ${activeTab === 'ai'
              ? 'border-b-4 border-cyan-500 text-cyan-400'
              : 'text-slate-400 hover:text-slate-200'}`}
          >
            🤖 AI Estimation
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* LEFT - INPUT FORM */}
          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl">
            <h2 className="text-3xl font-bold mb-6 text-white">
              {activeTab === 'ai' ? 'AI-Powered Estimation' : 'Traditional Estimation'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {activeTab === 'traditional' ? (
                <TraditionalForm data={traditionalData} onChange={handleTraditionalChange} />
              ) : (
                <AIForm data={aiData} onChange={handleAIChange} />
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-cyan-500 hover:bg-cyan-600 transition-all p-4 rounded-xl font-bold text-lg disabled:opacity-70"
              >
                {loading ? 'Calculating...' : 'Generate Estimation'}
              </button>
            </form>
          </div>

          {/* RIGHT - RESULTS */}
          <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-xl">
            <h2 className="text-3xl font-bold mb-6 text-white">Estimation Results</h2>
            {error && <p className="text-red-400 mb-4">{error}</p>}
            {result ? (
              <ResultsDisplay result={result} similarProjects={similarProjects} />
            ) : (
              <div className="h-[500px] flex items-center justify-center text-slate-500">
                Submit form to see results
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

/* ====================== Sub Components ====================== */
const fieldLabelClass = 'block text-sm text-slate-400 mb-2';
const fieldControlClass = 'w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none text-white';

const TraditionalForm = ({ data, onChange }) => (
  <div className="space-y-5">
    <div>
      <label className={fieldLabelClass}>Project Name</label>
      <input type="text" name="projectTypeName" placeholder="e.g. E-Commerce Platform" value={data.projectTypeName} onChange={onChange} className={fieldControlClass} />
    </div>

    <div>
      <label className={fieldLabelClass}>Number of Features</label>
      <input type="number" name="features" placeholder="e.g. 25" value={data.features} onChange={onChange} required min={1} className={fieldControlClass} />
    </div>

    <div>
      <label className={fieldLabelClass}>Number of Developers</label>
      <input type="number" name="developers" placeholder="e.g. 5" value={data.developers} onChange={onChange} required min={1} className={fieldControlClass} />
    </div>

    <div>
      <label className={fieldLabelClass}>COCOMO Development Mode</label>
      <select name="developmentMode" value={data.developmentMode} onChange={onChange} className={fieldControlClass}>
        <option value="organic">Organic</option>
        <option value="semi-detached">Semi-detached</option>
        <option value="embedded">Embedded</option>
      </select>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className={fieldLabelClass}>Complexity</label>
        <select name="complexity" value={data.complexity} onChange={onChange} className={fieldControlClass}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div>
        <label className={fieldLabelClass}>Project Type</label>
        <select name="projectType" value={data.projectType} onChange={onChange} className={fieldControlClass}>
          <option value="web">Web Application</option>
          <option value="mobile">Mobile App</option>
          <option value="fullstack">Full Stack</option>
          <option value="ai">AI / ML</option>
          <option value="blockchain">Blockchain</option>
        </select>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className={fieldLabelClass}>Team Experience</label>
        <select name="teamExperience" value={data.teamExperience} onChange={onChange} className={fieldControlClass}>
          <option value="junior">Junior</option>
          <option value="mid">Mid Level</option>
          <option value="senior">Senior</option>
        </select>
      </div>
      <div>
        <label className={fieldLabelClass}>Deadline Pressure</label>
        <select name="deadlinePressure" value={data.deadlinePressure} onChange={onChange} className={fieldControlClass}>
          <option value="low">Low</option>
          <option value="normal">Normal</option>
          <option value="high">High</option>
        </select>
      </div>
    </div>

    <div className="pt-5 border-t border-slate-800">
      <h3 className="text-white font-medium mb-3">COCOMO 81 - 15 Cost Drivers</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div>
          <label className={fieldLabelClass}>RELY</label>
          <select name="costDrivers.rely" value={data.costDrivers?.rely || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>
        <div>
          <label className={fieldLabelClass}>DATA</label>
          <select name="costDrivers.data" value={data.costDrivers?.data || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>
        <div>
          <label className={fieldLabelClass}>CPLX</label>
          <select name="costDrivers.cplx" value={data.costDrivers?.cplx || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>

        <div>
          <label className={fieldLabelClass}>TIME</label>
          <select name="costDrivers.time" value={data.costDrivers?.time || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
            <option value="extrahigh">Extra High</option>
          </select>
        </div>
        <div>
          <label className={fieldLabelClass}>STOR</label>
          <select name="costDrivers.stor" value={data.costDrivers?.stor || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
            <option value="extrahigh">Extra High</option>
          </select>
        </div>
        <div>
          <label className={fieldLabelClass}>VIRT</label>
          <select name="costDrivers.virt" value={data.costDrivers?.virt || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>

        <div>
          <label className={fieldLabelClass}>TURN</label>
          <select name="costDrivers.turn" value={data.costDrivers?.turn || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>
        <div>
          <label className={fieldLabelClass}>ACAP</label>
          <select name="costDrivers.acap" value={data.costDrivers?.acap || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="verylow">Very Low</option>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>
        <div>
          <label className={fieldLabelClass}>PCAP</label>
          <select name="costDrivers.pcap" value={data.costDrivers?.pcap || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="verylow">Very Low</option>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>

        <div>
          <label className={fieldLabelClass}>AEXP</label>
          <select name="costDrivers.aexp" value={data.costDrivers?.aexp || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="verylow">Very Low</option>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>
        <div>
          <label className={fieldLabelClass}>PEXP</label>
          <select name="costDrivers.pexp" value={data.costDrivers?.pexp || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="verylow">Very Low</option>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>
        <div>
          <label className={fieldLabelClass}>LTEX</label>
          <select name="costDrivers.ltex" value={data.costDrivers?.ltex || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="verylow">Very Low</option>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>

        <div>
          <label className={fieldLabelClass}>MODP</label>
          <select name="costDrivers.modp" value={data.costDrivers?.modp || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="verylow">Very Low</option>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>
        <div>
          <label className={fieldLabelClass}>TOOL</label>
          <select name="costDrivers.tool" value={data.costDrivers?.tool || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="verylow">Very Low</option>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>
        <div>
          <label className={fieldLabelClass}>SCED</label>
          <select name="costDrivers.sced" value={data.costDrivers?.sced || 'nominal'} onChange={onChange} className={fieldControlClass}>
            <option value="verylow">Very Low</option>
            <option value="low">Low</option>
            <option value="nominal">Nominal</option>
            <option value="high">High</option>
            <option value="veryhigh">Very High</option>
          </select>
        </div>
      </div>
    </div>
  </div>
);

const AIForm = ({ data, onChange }) => (
  <div className="space-y-5">
    <div>
      <label className={fieldLabelClass}>Project Name (Optional)</label>
      <input type="text" name="projectTypeName" placeholder="e.g. Customer Portal" value={data.projectTypeName} onChange={onChange} className={fieldControlClass} />
    </div>

    <div>
      <label className={fieldLabelClass}>Project Description</label>
      <textarea name="description" value={data.description} onChange={onChange} rows={8} placeholder="Describe your project in detail..." className={`${fieldControlClass} resize-y`} required />
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className={fieldLabelClass}>Developers</label>
        <input type="number" name="developers" placeholder="e.g. 5" value={data.developers} onChange={onChange} required min={1} className={fieldControlClass} />
      </div>
      <div>
        <label className={fieldLabelClass}>Team Experience</label>
        <select name="teamExperience" value={data.teamExperience} onChange={onChange} className={fieldControlClass}>
          <option value="junior">Junior</option>
          <option value="mid">Mid Level</option>
          <option value="senior">Senior</option>
        </select>
      </div>
    </div>

    <div>
      <label className={fieldLabelClass}>Expected Complexity</label>
      <select name="complexity" value={data.complexity} onChange={onChange} className={fieldControlClass}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </div>
  </div>
);


const ResultsDisplay = ({ result, similarProjects }) => {
  const { final, simple, cocomo } = result || {};
  const { basic, intermediate } = cocomo || {};

  const driverLabels = {
    rely: 'RELY',
    data: 'DATA',
    cplx: 'CPLX',
    time: 'TIME',
    stor: 'STOR',
    virt: 'VIRT',
    turn: 'TURN',
    acap: 'ACAP',
    pcap: 'PCAP',
    aexp: 'AEXP',
    pexp: 'PEXP',
    ltex: 'LTEX',
    modp: 'MODP',
    tool: 'TOOL',
    sced: 'SCED',
  };

  return (
    <div className="space-y-6">
      {/* Final Recommendation */}
      <div className="bg-slate-800 p-6 rounded-2xl border border-cyan-500/30">
        <h3 className="text-gray-400 mb-1">Final Recommendation</h3>
        <p className="text-5xl font-bold text-cyan-400">
          ${final?.cost?.toLocaleString() || '0'}
        </p>
        <p className="text-slate-400 mt-2">
          {final?.effort} person-months • {final?.schedule}
        </p>
      </div>

      {/* Three Models */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
          <h4 className="text-slate-400 text-sm font-medium">Simple Model</h4>
          <p className="text-3xl font-bold text-cyan-400 mt-2">${simple?.cost?.toLocaleString() || '0'}</p>
          <p className="text-sm text-slate-400">{simple?.effort} PM • {simple?.schedule}</p>
        </div>

        <div className="bg-slate-800 p-5 rounded-2xl border border-amber-500/30">
          <h4 className="text-amber-400 text-sm font-medium">Basic COCOMO</h4>
          <p className="text-3xl font-bold text-amber-300 mt-2">${basic?.cost?.toLocaleString() || '0'}</p>
          <p className="text-sm text-slate-400">{basic?.effort} PM • {basic?.schedule}</p>
          <p className="text-xs text-slate-500">KLOC: {basic?.kloc}</p>
        </div>

        <div className="bg-slate-800 p-5 rounded-2xl border border-purple-500/30">
          <h4 className="text-purple-400 text-sm font-medium">Intermediate COCOMO</h4>
          <p className="text-3xl font-bold text-purple-300 mt-2">${intermediate?.cost?.toLocaleString() || '0'}</p>
          <p className="text-sm text-slate-400">{intermediate?.effort} PM • {intermediate?.schedule}</p>
          <p className="text-xs text-slate-500">EAF: {intermediate?.eaf} • {intermediate?.modeLabel}</p>
        </div>
      </div>

      {/* Cost Drivers Breakdown */}
      <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
        <h4 className="text-white font-medium mb-4">COCOMO 81 - 15 Cost Drivers Applied</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
          {(intermediate?.costDriversApplied || []).map((d) => (
            <div key={d.key}>
              <span className="text-slate-400">{driverLabels[d.key] || d.key.toUpperCase()}:</span>{' '}
              {d.level} ({typeof d.multiplier === 'number' ? `${d.multiplier.toFixed(2)}x` : `${d.multiplier}x`})
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-4">
          Total Effort Adjustment Factor (EAF) = {intermediate?.eaf ?? 'N/A'}
        </p>
      </div>

      {/* Similar Projects */}
      {similarProjects?.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-white mb-4">Similar Historical Projects</h3>
          <div className="space-y-3">
            {similarProjects.map((proj, i) => (
              <div key={i} className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex justify-between items-center">
                <div>
                  <p className="font-medium text-white">{proj.projectType || proj.projectTypeName}</p>
                  <p className="text-sm text-slate-400">
                    {proj.features} features • {proj.developers} devs
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-cyan-400 font-bold">
                    ${ (proj.finalCost || proj.estimatedCost)?.toLocaleString() || '0' }
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default Estimation;

// const ResultsDisplay = ({ result, similarProjects }) => {
//   const { final, simple, cocomo } = result || {};
//   const { basic, intermediate } = cocomo || {};

//   return (
//     <div className="space-y-6">
//       {/* Final Recommendation */}
//       <div className="bg-slate-800 p-6 rounded-2xl border border-cyan-500/30">
//         <h3 className="text-gray-400 mb-1">Final Recommendation</h3>
//         <p className="text-5xl font-bold text-cyan-400">
//           ${final?.cost?.toLocaleString() || '0'}
//         </p>
//         <p className="text-slate-400 mt-2">
//           {final?.effort} person-months • {final?.schedule}
//         </p>
//       </div>

//       {/* Three Model Comparison */}
//       <div className="grid md:grid-cols-3 gap-4">
        
//         {/* Simple Model */}
//         <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700">
//           <h4 className="text-slate-400 text-sm font-medium">Simple Model</h4>
//           <p className="text-3xl font-bold text-cyan-400 mt-2">
//             ${simple?.cost?.toLocaleString() || '0'}
//           </p>
//           <p className="text-sm text-slate-400">
//             {simple?.effort} PM • {simple?.schedule}
//           </p>
//         </div>

//         {/* Basic COCOMO */}
//         <div className="bg-slate-800 p-5 rounded-2xl border border-amber-500/30">
//           <h4 className="text-amber-400 text-sm font-medium">Basic COCOMO</h4>
//           <p className="text-3xl font-bold text-amber-300 mt-2">
//             ${basic?.cost?.toLocaleString() || '0'}
//           </p>
//           <p className="text-sm text-slate-400">
//             {basic?.effort} PM • {basic?.schedule}
//           </p>
//           <p className="text-xs text-slate-500 mt-1">
//             KLOC: {basic?.kloc || 'N/A'}
//           </p>
//         </div>

//         {/* Intermediate COCOMO */}
//         <div className="bg-slate-800 p-5 rounded-2xl border border-purple-500/30">
//           <h4 className="text-purple-400 text-sm font-medium">Intermediate COCOMO</h4>
//           <p className="text-3xl font-bold text-purple-300 mt-2">
//             ${intermediate?.cost?.toLocaleString() || '0'}
//           </p>
//           <p className="text-sm text-slate-400">
//             {intermediate?.effort} PM • {intermediate?.schedule}
//           </p>
//           <p className="text-xs text-slate-500 mt-1">
//             EAF: {intermediate?.eaf || 'N/A'} • {intermediate?.modeLabel}
//           </p>
//         </div>
//       </div>

//       {/* Similar Projects */}
//       {similarProjects?.length > 0 && (
//         <div className="mt-8">
//           <h3 className="text-lg font-semibold text-white mb-4">Similar Historical Projects</h3>
//           <div className="space-y-3">
//             {similarProjects.map((proj, i) => (
//               <div key={i} className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex justify-between items-center">
//                 <div>
//                   <p className="font-medium text-white">{proj.projectType || proj.projectTypeName}</p>
//                   <p className="text-sm text-slate-400">
//                     {proj.features} features • {proj.developers} devs
//                   </p>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-cyan-400 font-bold">
//                     ${ (proj.finalCost || proj.estimatedCost)?.toLocaleString() || '0' }
//                   </p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };