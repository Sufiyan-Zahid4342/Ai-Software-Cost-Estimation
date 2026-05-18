// Home.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-6xl font-bold text-green-400 leading-tight">
            AI Powered <span className="text-cyan-400">Cost Estimation</span>
          </h1>

          <p className="text-gray-400 mt-6 text-lg">
            Estimate software project cost using AI, historical data,
            COCOMO models and advanced analytics.
          </p>

          <div className="flex gap-5 mt-8">
            <Link
              to="/dashboard"
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-bold"
            >
              Get Started
            </Link>

            <Link
              to="/estimate"
              className="border border-slate-700 px-8 py-4 rounded-xl"
            >
              Live Demo
            </Link>
          </div>
        </motion.div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2103/2103633.png"
            alt=""
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;