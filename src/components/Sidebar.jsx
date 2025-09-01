import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  HiOutlineViewGrid, 
  HiOutlineCalendar, 
  HiOutlineCheckCircle, 
  HiOutlineFlag, 
  HiOutlineUsers, 
  HiOutlineUser, 
  HiOutlineCog 
} from "react-icons/hi";

const menus = [
  { path: "/", label: "Dashboard", icon: <HiOutlineViewGrid size={22} /> },
  { path: "/planning", label: "Planning", icon: <HiOutlineCalendar size={22} /> },
  { path: "/tasks", label: "Tâches", icon: <HiOutlineCheckCircle size={22} /> },
  { path: "/goals", label: "Objectifs", icon: <HiOutlineFlag size={22} /> },
  { path: "/employees", label: "Employés", icon: <HiOutlineUsers size={22} /> },
  { path: "/profile", label: "Profil", icon: <HiOutlineUser size={22} /> },
  { path: "/settings", label: "Paramètres", icon: <HiOutlineCog size={22} /> },
];

const Sidebar = () => {
  const location = useLocation();
  return (
    <aside className="w-64 h-screen bg-[#005ac6] text-white p-6 flex flex-col shadow-lg">
      
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-wide">GUEST CAMEROON</h1>
        <p className="text-sm text-blue-200 mt-1">Dashboard interne</p>
      </div>

      {/* Menu */}
      <nav className="flex-1 space-y-2">
        {menus.map((m) => {
          const active = location.pathname === m.path;
          return (
            <Link key={m.path} to={m.path}>
              <motion.div
                initial={{ opacity: 0.7 }}
                animate={{ opacity: active ? 1 : 0.9 }}
                whileHover={{ scale: 1.05, x: 5 }}
                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                  active ? "bg-blue-800 font-semibold shadow-md" : "hover:bg-blue-700"
                }`}
              >
                {m.icon}
                <span className="text-md">{m.label}</span>
              </motion.div>
            </Link>
          
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-auto text-sm text-blue-100">
        <div>Version interne • 1.0</div>
        <div className="mt-2">Contact IT: it@company.local</div>
      </div>
    </aside>
  );
};

export default Sidebar;
