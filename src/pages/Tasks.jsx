import Card from "../components/Card";
import { motion } from "framer-motion";

const statusBadge = (status) => {
  if (status === "done") return "bg-green-100 text-green-700";
  if (status === "inprogress") return "bg-red-100 text-red-700";
  if (status === "todo") return "bg-orange-100 text-orange-700";
  return "bg-gray-100 text-gray-700";
};

const Tasks = () => {
  const tasks = [
    { id: 1, title: "Préparer présentation", assignee: "Alice", due: "2025-09-02", status: "inprogress" },
    { id: 2, title: "Envoyer rapport", assignee: "Marc", due: "2025-08-28", status: "done" },
    { id: 3, title: "Planifier réunion", assignee: "Sophie", due: "2025-09-06", status: "todo" },
  ];

  return (
    <div className="p-6">
      <Card title="Liste des tâches">
        <ul className="space-y-3">
          {tasks.map((t) => (
            <motion.li
              key={t.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex justify-between items-center p-3 border rounded"
            >
              <div>
                <div className="font-medium">{t.title}</div>
                <div className="text-xs text-gray-500">{t.assignee} • échéance {t.due}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-sm ${statusBadge(t.status)}`}>
                  {t.status === "done" ? "Terminé" : t.status === "inprogress" ? "En cours" : "À faire"}
                </span>
                <button className="text-sm px-3 py-1 border rounded">Détails</button>
              </div>
            </motion.li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

export default Tasks;
