import Card from "../components/Card";
import EmployeeCard from "../components/EmployeeCard";

const Employees = () => {
  const employees = [
    { id: 1, name: "Alice Dupont", role: "Développeuse", photo: "", status: "inprogress" },
    { id: 2, name: "Marc Leblanc", role: "Designer", photo: "", status: "todo" },
    { id: 3, name: "Sophie Martin", role: "Chef de projet", photo: "", status: "done" },
  ];

  return (
    <div className="p-6">
      <Card title="Gestion des employés">
        <div className="grid gap-3">
          {employees.map((e) => (
            <EmployeeCard key={e.id} {...e} />
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Employees;
