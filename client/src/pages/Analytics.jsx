// // client/src/pages/Analytics.jsx
// import { useEffect, useState } from "react";
// import DashboardLayout from "../components/layout/DashboardLayout";
// import CostChart from "../components/charts/CostChart";
// import { getChartData } from "../services/api";

// const Analytics = () => {
//   const [chartData, setChartData] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const data = await getChartData();
//         setChartData(data);
//       } catch (error) {
//         console.error("Failed to load chart data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//     <DashboardLayout>
//       <div className="space-y-8">
//         <div>
//           <h1 className="text-4xl font-bold text-gray-900">Analytics</h1>
//           <p className="text-gray-600 mt-2">Cost trends over time</p>
//         </div>

//         <div className="bg-white p-8 rounded-3xl shadow-sm border">
//           {loading ? (
//             <p className="text-center py-12 text-gray-500">Loading chart...</p>
//           ) : (
//             <CostChart data={chartData} />
//           )}
//         </div>

//         <div className="text-sm text-gray-500 bg-gray-50 p-4 rounded-2xl">
//           💡 Tip: Create more estimations in different months to see beautiful trends.
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// };

// export default Analytics;
// client/src/pages/Analytics.jsx
import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import CostChart from "../components/charts/CostChart";
import { getChartData } from "../services/api";

const Analytics = () => {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getChartData();
        setChartData(data);
      } catch (error) {
        console.error("Failed to load chart data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-white">Analytics</h1>
          <p className="text-slate-400 mt-2">Cost trends over time</p>
        </div>

        <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
          {loading ? (
            <div className="h-[400px] flex items-center justify-center text-slate-400">
              Loading chart...
            </div>
          ) : (
            <CostChart data={chartData} />
          )}
        </div>

        <div className="text-sm text-slate-400 bg-slate-900/50 border border-slate-700 p-4 rounded-2xl">
          💡 Tip: Create more estimations in different months to see beautiful trends.
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;