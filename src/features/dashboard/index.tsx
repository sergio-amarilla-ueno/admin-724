import React from 'react';

const DashboardPage: React.FC = () => {
  return (
    <div className="p-6 bg-white rounded-lg shadow">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Dashboard</h1>
      <p className="text-gray-600">
        Bienvenido al panel de control de tu administrador.
      </p>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-blue-100 p-4 rounded-lg shadow-sm">
          <h3 className="font-semibold text-lg text-blue-700">Métricas Clave</h3>
          <p className="text-blue-600">Total de Usuarios: 125</p>
          <p className="text-blue-600">Total de Productos: 500</p>
        </div>
        <div className="bg-green-100 p-4 rounded-lg shadow-sm">
          <h3 className="font-semibold text-lg text-green-700">Actividad Reciente</h3>
          <p className="text-green-600">Nuevo registro hace 5 minutos.</p>
          <p className="text-green-600">Producto 'X' actualizado.</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;