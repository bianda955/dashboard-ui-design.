import React from "react";

export default function Profile() {
  return (
    <div className="bg-white rounded-md shadow p-6 max-w-2xl">
      <h2 className="text-xl font-bold mb-4">Profil</h2>
      <div className="flex items-center gap-6">
        <div className="w-24 h-24 rounded-full bg-gray-200" />
        <div>
          <div className="font-semibold">Admin</div>
          <div className="text-sm text-gray-600">admin@company.com</div>
          <div className="mt-3 text-sm text-gray-700">Rôle: Administrateur</div>
        </div>
      </div>
    </div>
  );
}
