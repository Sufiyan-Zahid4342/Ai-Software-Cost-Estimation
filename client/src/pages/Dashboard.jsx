// // client/src/pages/Dashboard.jsx
// import { useEffect, useState } from "react";
// import DashboardLayout from "../components/layout/DashboardLayout";
// import StatCard from "../components/cards/StatCard";
// import { getStats } from "../services/api";

// const Dashboard = () => {
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const data = await getStats();
//         setStats(data);
//       } catch (err) {
//         setError(err.message || "Failed to load stats");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchStats();
//   }, []);

//   if (loading) {
//     return (
//       <DashboardLayout>
//         <div className="flex items-center justify-center h-64">
//           <p className="text-gray-500">Loading dashboard...</p>
//         </div>
//       </DashboardLayout>
//     );
//   }

//   return (
//     <DashboardLayout>
//       <div className="mb-8">
//         <h1 className="text-4xl font-bold text-gray-900">EstiMate AI Dashboard</h1>
//         <p className="text-gray-600 mt-2">Overview of your project estimations</p>
//       </div>

//       {error && (
//         <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl mb-6">
//           {error}
//         </div>
//       )}

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatCard 
//           title="Total Projects" 
//           value={stats?.totalProjects || 0} 
//           icon="📊"
//         />
//         <StatCard 
//           title="Total Estimated Cost" 
//           value={`$${(stats?.totalCost || 0).toLocaleString()}`} 
//           icon="💰"
//         />
//         <StatCard 
//           title="Total Effort" 
//           value={`${(stats?.totalEffort || 0).toLocaleString()} PM`} 
//           icon="⏳"
//         />
//         <StatCard 
//           title="Average Cost per Project" 
//           value={`$${(stats?.avgCost || 0).toLocaleString()}`} 
//           icon="📈"
//         />
//       </div>

//       {/* Future: Can add more sections like Recent Projects, Top Project Types, etc. */}
//     </DashboardLayout>
//   );
// };

// export default Dashboard;
// client/src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import StatCard from "../components/cards/StatCard";
import { getStats } from "../services/api";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getStats();
        setStats(data);
      } catch (err) {
        setError(err.message || "Failed to load stats");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-slate-400">Loading dashboard...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white">EstiMate AI Dashboard</h1>
        <p className="text-slate-400 mt-2">Overview of your project estimations</p>
      </div>

      {error && (
        <div className="bg-red-900/30 border border-red-700 text-red-400 p-4 rounded-xl mb-8">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Projects" 
          value={stats?.totalProjects || 0} 
          icon="📊"
        />
        <StatCard 
          title="Total Estimated Cost" 
          value={`$${(stats?.totalCost || 0).toLocaleString()}`} 
          icon="💰"
        />
        <StatCard 
          title="Total Effort" 
          value={`${(stats?.totalEffort || 0).toLocaleString()} PM`} 
          icon="⏳"
        />
        <StatCard 
          title="Average Cost" 
          value={`$${(stats?.avgCost || 0).toLocaleString()}`} 
          icon="📈"
        />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;