import Card from "../components/Card";
import ProgressBar from "../components/ProgressBar";

const Goals = () => {
  const goals = [
    { id: 1, title: "Atteindre 10k ventes", progress: 45 },
    { id: 2, title: "Déployer feature X", progress: 80 },
    { id: 3, title: "Réduire churn", progress: 30 },
  ];

  return (
    <div className="p-6 space-y-4">
      {goals.map((g) => (
        <Card key={g.id} title={g.title}>
          <ProgressBar value={g.progress} />
          <div className="text-sm text-gray-500 mt-2">{g.progress}% atteint</div>
        </Card>
      ))}
    </div>
  );
};

export default Goals;
