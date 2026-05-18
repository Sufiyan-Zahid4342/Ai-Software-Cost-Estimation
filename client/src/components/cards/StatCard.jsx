// StatCard.jsx
const StatCard = ({ title, value }) => {
  return (
    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-lg hover:scale-105 transition-all duration-300">
      <h2 className="text-gray-400 text-sm">{title}</h2>
      <h1 className="text-4xl font-bold mt-2 text-cyan-400">{value}</h1>
    </div>
  );
};

export default StatCard;