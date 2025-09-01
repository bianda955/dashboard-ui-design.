import { motion } from "framer-motion";

const Navbar = ({ onSearch }) => {
  return (
    <header className="w-full bg-gray-200 shadow-lg p-4 flex justify-between items-center">
      
      {/* Titre + Recherche */}
      <div className="flex items-center gap-6">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-blue-900"
        >
          Tableau de bord
        </motion.h2>

        {/* Barre de recherche */}
        <div className="hidden md:block">
          <input
            onChange={(e) => onSearch?.(e.target.value)}
            type="text"
            placeholder="Rechercher tâches, employés..."
            className="w-80 px-4 py-2 rounded-full border border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Boutons + Profil */}
      <div className="flex items-center gap-6">
        {/* Bouton Aide */}
        <button className="px-4 py-2 bg-white text-blue-900 font-medium rounded-full shadow hover:bg-blue-50 transition">
          Aide
        </button>

        {/* Profil */}
        <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-2xl shadow-lg hover:shadow-xl transition cursor-pointer">
          <div className="text-right">
            <div className="text-sm font-semibold text-gray-800">Bianda Lagrace</div>
            <div className="text-xs text-gray-500">Admin</div>
          </div>
          <img
            src="https://via.placeholder.com/40"
            alt="profile"
            className="w-12 h-12 rounded-full border-2 border-blue-600 shadow-sm"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
