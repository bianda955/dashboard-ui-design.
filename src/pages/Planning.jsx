import Card from "../components/Card";

/*
  Ici j'ajoute un mini-planning statique.
  Tu peux remplacer par un calendrier réel (react-big-calendar, fullcalendar) si tu veux.
*/

const events = [
  { id: 1, title: "Standup", date: "2025-08-31 09:00" },
  { id: 2, title: "Revue sprint", date: "2025-09-03 14:00" },
  { id: 3, title: "Présentation client", date: "2025-09-05 11:00" },
];

const Planning = () => {
  return (
    <div className="p-6">
      <Card title="Planning & Réunions">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium mb-2">Évènements à court terme</h4>
            <ul className="space-y-2">
              {events.map((e) => (
                <li key={e.id} className="p-3 border rounded">
                  <div className="font-medium">{e.title}</div>
                  <div className="text-xs text-gray-500">{e.date}</div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-2">Mini calendrier</h4>
            <div className="h-48 flex items-center justify-center border rounded text-sm text-gray-500">
              (Mini-calendrier — remplacer par un calendrier interactif)
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Planning;
