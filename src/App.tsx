import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext'; 
import { ProtectedRoute } from './auth/ProtectedRoute'; 
import AdminLayout from './layouts/AdminLayout';
//import DashboardPage from './features/dashboard';
//import UsersPage from './features/users';
//import { adminRoutes } from './routes';
import HabilitarServiciosClientes from './features/admin/HabilitarServiciosClientes/Index';
import GestionPin from './features/admin/HabilitarServiciosClientes/GestionPin';
import GestionCelulares from './features/admin/HabilitarServiciosClientes/GestionCelulares';
import Login from './components/Login'; 
import AyudaIndex from './features/ayuda/AyudaIndex';
import EmpresasTelefonicasPage from './features/administracion/empresa-telefonica/components/EmpresasTelefonicasPage';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* 1. RUTA PÚBLICA */}
          <Route path="/login" element={<Login />} />

          {/* 2. RUTAS PROTEGIDAS (Requieren Token) */}
          <Route element={<ProtectedRoute />}>
            {/* Definimos /admin como la base de nuestro panel */}
            <Route path="/" element={<AdminLayout />}>
              {/* Aquí las rutas son relativas al padre /admin */}
              {/* <Route path="dashboard" element={<DashboardPage />} /> */}
              {/* <Route path="users" element={<UsersPage />} /> */}
              <Route path="servicios-clientes" element={<HabilitarServiciosClientes />} />
              <Route path="servicios-clientes/:id/pines" element={<GestionPin />} />
              <Route path="servicios-clientes/:id/celulares" element={<GestionCelulares />} />
              <Route path="empresas-telefonicas" element={<EmpresasTelefonicasPage/>} />
              <Route path="servicios-de-vision-movil" element={"vision-movil"} />
              <Route path="servicios-telefonia" element={"servicios-telefonia"} />
              <Route path="menu-sistema" element={"menu-sistema"} />
              <Route path="parametros-topes" element={"parametros-topes"} />
              
              <Route path="consultas/movimientos-por-clientes" element={<EmpresasTelefonicasPage/>} />
              <Route path="consultas/movimientos-por-servicios" element={"movimientos-por-servicios"} />
              <Route path="consultas/topes-por-clientes" element={"topes-por-clientes"} />

              <Route path="informes/listado-de-clientes" element={"listado-de-clientes"} />
              <Route path="informes/listado-de-movimientos" element={"listado-de-movimientos"} />
              <Route path="informes/listado-de-registros" element={"listado-de-registros"} />

              <Route path="ayuda" element={<AyudaIndex/>} />

              {/* Redirección interna: Si entran a /admin solo, van al dashboard */}
              <Route index element={<Navigate to="servicios-clientes" replace />} />
            </Route>
          </Route>

          {/* 3. MANEJO DE REDIRECCIONES GLOBALES */}
          {/* Si entran a la raíz "/", redirigimos al login o al dashboard dependiendo de la auth */}
          <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
          
          {/* 404 General */}
          <Route path="*" element={
            <div className="flex h-screen items-center justify-center bg-slate-50">
              <div className="text-center">
                <h1 className="text-9xl font-black text-slate-200">404</h1>
                <p className="text-2xl font-bold text-slate-600 mt-4">Página no encontrada</p>
                <button 
                  onClick={() => window.location.href = '/'}
                  className="mt-6 bg-brand text-white px-6 py-2 rounded-xl font-bold"
                >
                  Volver al inicio
                </button>
              </div>
            </div>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;



// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import AdminLayout from './layouts/AdminLayout';
// import DashboardPage from './features/dashboard';
// import UsersPage from './features/users';
// import { adminRoutes } from './routes';
// import PersonasHabilitadas from './features/admin/PersonasHabilitadas';
// import GestionPin from './features/admin/GestionPin';
// import GestionCelulares from './features/admin/GestionCelulares';

// function App() {
//   return (
//     <Router>
//       <AdminLayout>
//         <Routes>
//           {/* Rutas principales */}
//           <Route path={adminRoutes[0].path} element={<DashboardPage />} />
//           <Route path={adminRoutes[1].path} element={<UsersPage />} />
//           <Route path="/admin/servicios-clientes" element={<PersonasHabilitadas />} />
//           <Route path="/admin/servicios-clientes" element={<PersonasHabilitadas />} />
//           <Route path="/admin/servicios-clientes/:id/pines" element={<GestionPin />} />
//           <Route path="/admin/servicios-clientes/:id/celulares" element={<GestionCelulares />} />

//           {/* Rutas futuras se añadirán aquí, quizás de forma dinámica */}
//           {/* Por ejemplo:
//           <Route path="/products" element={<ProductsPage />} />
//           */}

//           {/* Página 404 - Opcional, pero recomendado */}
//           <Route path="*" element={
//             <div className="p-6 text-center text-red-600 text-2xl font-bold">
//               404 - Página no encontrada
//             </div>
//           } />
//         </Routes>
//       </AdminLayout>
//     </Router>
//   );
// }

// export default App;