// Input.jsx
const Input = ({ type, placeholder, name, onChange }) => {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      onChange={onChange}
      className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none"
    />
  );
};

export default Input;