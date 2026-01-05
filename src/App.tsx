
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AdminLayout from './layouts/AdminLayout';
import DashboardPage from './features/dashboard';
import UsersPage from './features/users';
import { adminRoutes } from './routes';
import HabilitarServicios from './features/admin/HabilitarServicios';
import GestionPin from './features/admin/GestionPin';
import GestionCelulares from './features/admin/GestionCelulares';

function App() {
  return (
    <Router>
      <AdminLayout>
        <Routes>
          {/* Rutas principales */}
          <Route path={adminRoutes[0].path} element={<DashboardPage />} />
          <Route path={adminRoutes[1].path} element={<UsersPage />} />
          <Route path="/admin/servicios-clientes" element={<HabilitarServicios />} />
          <Route path="/admin/servicios-clientes" element={<HabilitarServicios />} />
          <Route path="/admin/servicios-clientes/:id/pines" element={<GestionPin />} />
          <Route path="/admin/servicios-clientes/:id/celulares" element={<GestionCelulares />} />

          {/* Rutas futuras se añadirán aquí, quizás de forma dinámica */}
          {/* Por ejemplo:
          <Route path="/products" element={<ProductsPage />} />
          */}

          {/* Página 404 - Opcional, pero recomendado */}
          <Route path="*" element={
            <div className="p-6 text-center text-red-600 text-2xl font-bold">
              404 - Página no encontrada
            </div>
          } />
        </Routes>
      </AdminLayout>
    </Router>
  );
}

export default App;