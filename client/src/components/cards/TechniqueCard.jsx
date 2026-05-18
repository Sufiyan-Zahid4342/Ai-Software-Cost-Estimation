// TechniqueCard.jsx
const TechniqueCard = ({ title, description }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
      <h2 className="text-2xl font-bold text-cyan-400">
        {title}
      </h2>

      <p className="text-gray-400 mt-4">
        {description}
      </p>
    </div>
  );
};

export default TechniqueCard;