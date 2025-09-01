const EmployeeCard = ({ name, role, photo, status }) => {
    const statusMap = {
      done: { text: "Terminé", color: "bg-green-100 text-green-700" },
      inprogress: { text: "En cours", color: "bg-red-100 text-red-700" },
      todo: { text: "À faire", color: "bg-orange-100 text-orange-700" },
    };
  
    const s = statusMap[status] || { text: "Inconnu", color: "bg-gray-100 text-gray-700" };
  
    return (
      <div className="flex items-center justify-between bg-white shadow rounded-lg p-3">
        <div className="flex items-center gap-3">
          <img
            src={photo || "https://via.placeholder.com/48"}
            alt={name}
            className="w-12 h-12 rounded-full"
          />
          <div>
            <div className="font-medium">{name}</div>
            <div className="text-sm text-gray-500">{role}</div>
          </div>
        </div>
        <div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${s.color}`}>{s.text}</span>
        </div>
      </div>
    );
  };
  
  export default EmployeeCard;
  