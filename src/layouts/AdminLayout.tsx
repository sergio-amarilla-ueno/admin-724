import React from 'react';
import { Outlet } from 'react-router-dom'; // Importante para rutas anidadas
import Sidebar from './Sidebar';
import Header from './Header';

const AdminLayout: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Barra lateral fija */}
      <Sidebar /> 
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Encabezado superior */}
        <Header />
        
        {/* Contenedor principal de contenido dinámico */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">
          {/* Outlet renderiza automáticamente la página correspondiente a la ruta hija */}
          <Outlet /> 
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;