// DashboardLayout.jsx
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

const DashboardLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Navbar />

        <main className="p-6 overflow-y-auto">
          {children}
        </main>
         <div className="fixed bottom-0  w-full left-0">
        <Footer />
      </div>
      </div>
     
    </div>
  );
};

export default DashboardLayout;