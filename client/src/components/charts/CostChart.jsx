// client/src/components/charts/CostChart.jsx
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { getChartData } from "../../services/api";

const CostChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const rawData = await getChartData();

        // Transform data for better display
        const formattedData = rawData.map(item => ({
          month: `${item._id.year}-${String(item._id.month).padStart(2, '0')}`,
          cost: item.totalCost || 0,
          count: item.count || 0,
        }));

        setData(formattedData);
      } catch (err) {
        setError(err.message || "Failed to load chart");
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center text-gray-500">
        Loading chart...
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-red-500 text-sm p-4">
        Could not load chart ({error})
      </p>
    );
  }

  if (!data.length) {
    return (
      <div className="w-full h-[400px] flex items-center justify-center text-gray-500 bg-gray-50 rounded-2xl">
        No estimation history yet.<br />Create some estimates to see monthly trends.
      </div>
    );
  }

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="month" 
            stroke="#6b7280"
            fontSize={12}
          />
          <YAxis 
            stroke="#6b7280"
            fontSize={12}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip 
            formatter={(value) => [`$${value.toLocaleString()}`, "Total Cost"]}
            labelStyle={{ color: "#374151" }}
          />
          <Line
            type="monotone"
            dataKey="cost"
            stroke="#06b6d4"        // Same color as your previous version
            strokeWidth={4}
            dot={{ fill: "#06b6d4", r: 5 }}
            activeDot={{ r: 7 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CostChart;