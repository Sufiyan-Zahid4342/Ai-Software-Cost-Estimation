// Navbar.jsx
const Navbar = () => {
  return (
    <div className="h-20 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6">
      <div>
        <h1 className="text-2xl font-bold">EstiMate AI</h1>
      </div>

      <div className="flex items-center gap-4">
<img className="w-15 h-15 rounded-full bg-cyan-500" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzbSTj-MbTN-VXGUOduG28e8atwSS1yq04nw&s" alt="logo" /></div>
 
    </div>
  );
};

export default Navbar;