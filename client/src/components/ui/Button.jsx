// Button.jsx
const Button = ({ children, className }) => {
  return (
    <button
      className={`bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl font-bold transition-all ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;