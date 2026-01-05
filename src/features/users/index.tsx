import React from 'react';

const UsersPage: React.FC = () => {
  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Gestión de Usuarios</h1>
      <p className="text-gray-600">
        Aquí podrás ver, crear, editar y eliminar usuarios.
      </p>
      <div className="mt-8">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
          Agregar Nuevo Usuario
        </button>
        {/* Aquí iría una tabla de usuarios más adelante */}
        <div className="mt-4 p-4 border rounded-md">
          <p className="text-gray-500">Tabla de usuarios aparecerá aquí...</p>
        </div>
      </div>
    </div>
  );
};

export default UsersPage;