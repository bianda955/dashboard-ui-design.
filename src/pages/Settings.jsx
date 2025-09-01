import React from "react";

export default function Settings() {
  return (
    <div className="bg-white rounded-md shadow p-6 max-w-2xl">
      <h2 className="text-xl font-bold mb-4">Paramètres</h2>
      <div className="space-y-4 text-sm text-gray-700">
        <div>
          <label className="block font-medium">Thème</label>
          <select className="mt-1 border rounded px-2 py-1">
            <option>Clair</option>
            <option>Sombre</option>
          </select>
        </div>

        <div>
          <label className="block font-medium">Notifications</label>
          <select className="mt-1 border rounded px-2 py-1">
            <option>Activées</option>
            <option>Désactivées</option>
          </select>
        </div>
      </div>
    </div>
  );
}
