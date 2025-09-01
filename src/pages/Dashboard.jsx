import { Card, CardContent } from "@/components/ui/Card";
import { motion } from "framer-motion";
import ProgressBar from "../components/ProgressBar";

const Dashboard = () => {
  const meetings = [
    { day: "Lundi 09:00", title: "Standup équipe produit" },
    { day: "Mercredi 14:00", title: "Revue sprint" },
  ];

  const priorities = [
    { title: "Préparer démo client", assigned: "Alice", due: "2025-09-02", status: "En cours" },
    { title: "Clôturer rapport Q3", assigned: "Marc", due: "2025-09-05", status: "À faire" },
  ];

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* GRID principale */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Résumé */}
        <motion.div whileHover={{ scale: 1.02 }} className="overflow-hidden">
          <Card className="rounded-3xl shadow-xl bg-gradient-to-r from-blue-900 via-blue-700 to-red-500 text-white">
            <CardContent className="p-8">
              <h2 className="font-bold text-xl mb-4">Résumé</h2>
              <p className="text-3xl font-extrabold">
                4 <span className="text-sm font-normal text-white/70">Réunions</span>
              </p>
              <p className="text-3xl font-extrabold mt-2">
                3 <span className="text-sm font-normal text-white/70">Tâches en retard</span>
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Objectif principal */}
        <motion.div whileHover={{ scale: 1.02 }} className="overflow-hidden">
          <Card className="rounded-3xl shadow-xl bg-white">
            <CardContent className="p-8">
              <h2 className="text-blue-900 font-bold text-xl mb-4">🎯 Objectif principal</h2>
              <ProgressBar
                value={65}
                className="h-4 rounded-full overflow-hidden"
                style={{ background: "linear-gradient(to right, #2563EB, #EF4444)" }}
              />
              <p className="text-sm text-gray-500 mt-2">65% de l'objectif trimestriel atteint</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Priorités */}
        <motion.div whileHover={{ scale: 1.02 }} className="overflow-hidden">
          <Card className="rounded-3xl shadow-xl bg-white">
            <CardContent className="p-8">
              <h2 className="text-blue-900 font-bold text-xl mb-4">🔥 Priorités</h2>
              <ul className="space-y-4 max-h-72 overflow-y-auto pr-2">
                {priorities.map((p, i) => (
                  <li
                    key={i}
                    className="flex justify-between items-center border-b border-blue-100 pb-3"
                  >
                    <div className="max-w-[70%] truncate">
                      <p className="font-semibold text-gray-800 truncate">{p.title}</p>
                      <span className="text-sm text-gray-500 truncate">
                        {p.assigned} • échéance {p.due}
                      </span>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                        p.status === "En cours"
                          ? "bg-red-100 text-red-600"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {p.status}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Seconde ligne */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        
        {/* Équipe */}
        <motion.div whileHover={{ scale: 1.02 }} className="overflow-hidden">
          <Card className="rounded-3xl shadow-xl bg-white">
            <CardContent className="p-8">
              <h2 className="text-blue-900 font-bold text-xl mb-4">👥 Équipe - Aperçu</h2>
              <div className="flex items-center space-x-4">
                <img src="/avatar1.png" alt="Alice" className="w-12 h-12 rounded-full border-2 border-blue-200" />
                <div className="truncate">
                  <p className="font-semibold text-gray-800 truncate">Alice Dupont</p>
                  <span className="text-sm text-gray-500 truncate">Développeuse</span>
                </div>
                <span className="ml-auto bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap">
                  En cours
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Réunions à venir */}
        <motion.div whileHover={{ scale: 1.02 }} className="overflow-hidden">
          <Card className="rounded-3xl shadow-xl bg-white">
            <CardContent className="p-8">
              <h2 className="text-blue-900 font-bold text-xl mb-4">📅 Réunions à venir</h2>
              <ul className="space-y-3 text-sm text-gray-700 max-h-64 overflow-y-auto pr-2">
                {meetings.map((m, i) => (
                  <li key={i}>• <span className="font-medium">{m.day}</span> – {m.title}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Tâches en retard */}
        <motion.div whileHover={{ scale: 1.02 }} className="overflow-hidden">
          <Card className="rounded-3xl shadow-xl bg-white">
            <CardContent className="p-8">
              <h2 className="text-blue-900 font-bold text-xl mb-4">⚠️ Tâches en retard</h2>
              <p className="text-red-600 font-semibold text-lg">3 tâches en retard</p>
              <button className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-800">
                Prioriser
              </button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
