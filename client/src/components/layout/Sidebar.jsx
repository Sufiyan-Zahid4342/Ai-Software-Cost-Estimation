// Sidebar.jsx
import { Link } from "react-router-dom";
import {
  FaChartBar,
  FaMoneyBill,
  FaHistory,
  FaHome,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="w-72 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col">
      <div className="p-6 text-3xl font-bold text-cyan-400">
        EstiMate AI
      </div>

      <nav className="flex flex-col gap-4 p-4">
        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
        >
          <FaHome /> Dashboard
        </Link>

        <Link
          to="/estimate"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
        >
          <FaMoneyBill /> Estimation
        </Link>

        <Link
          to="/analytics"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
        >
          <FaChartBar /> Analytics
        </Link>

        <Link
          to="/history"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
        >
          <FaHistory /> History
        </Link>
      </nav>
    </div>
  );
};

export default Sidebar;