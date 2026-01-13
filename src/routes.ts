import { LayoutDashboard, Users, ShieldCheck, BookOpenText, BadgeAlert } from 'lucide-react';

export const adminRoutes = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/users', label: 'Usuarios', icon: Users },
  {
    label: 'Administración',
    icon: ShieldCheck,
    children: [
      { path: '/admin/servicios-clientes', label: 'Habilitar servicios a clientes' },
      { path: '/admin/empresas-telefonicas', label: 'Empresas telefónicas' },
      { path: '/admin/vision-movil', label: 'Servicio de visión móvil' },
      { path: '/admin/servicios-telefonia', label: 'Servicios por telefonía' },
      { path: '/admin/menu-sistema', label: 'Menú de sistema #724' },
      { path: '/admin/parametros-topes', label: 'Parámetros de topes' },
    ]
  },
  {
    label: 'Consulta',
    icon: BadgeAlert,
    children: [
      { path: '/admin/consulta/movimientos-por-clientes', label: 'Movimientos por clientes' },
    ]
  }
];

export const getRouteLabel = (path: string): string => {
  if (path.includes('/pines')) return 'Gestión de PIN';
  if (path.includes('/celulares')) return 'Celulares Habilitados';
  
  for (const route of adminRoutes) {
    if (route.path === path) return route.label;
    if (route.children) {
      const child = route.children.find(c => c.path === path);
      if (child) return child.label;
    }
  }
  return 'Panel de Control';
};


// import { LayoutDashboard, Users, ShieldCheck, BookOpenText, BadgeAlert } from 'lucide-react';

// export const adminRoutes = [
//   { path: '/', label: 'Dashboard', icon: LayoutDashboard },
//   { path: '/users', label: 'Usuarios', icon: Users },
//   {
//     label: 'Administración',
//     icon: ShieldCheck,
//     isCollapsible: true,
//     children: [
//       { path: '/admin/servicios-clientes', label: 'Habilitar servicios a clientes' },
//       { path: '/admin/empresas-telefonicas', label: 'Empresas telefónicas' },
//       { path: '/admin/vision-movil', label: 'Servicio de visión móvil' },
//       { path: '/admin/servicios-telefonia', label: 'Servicios por telefonía' },
//       { path: '/admin/menu-sistema', label: 'Menú de sistema #724' },
//       { path: '/admin/parametros-topes', label: 'Parámetros de topes' },
      
//     ]
//   },
//   {
//     label: 'Consulta',
//     icon: BadgeAlert,
//     isCollapsible: true,
//     children: [
//       { path: '/consulta/movimientos-por-clientes', label: 'Movimientos por clientes' },
//       { path: '', label: 'Movimientos por servicio' },
//       { path: '', label: 'Topes de cliente' },
//     ]
//   },
//   {
//     label: 'Informes',
//     icon: BookOpenText,
//     isCollapsible: true,
//     children: [
//       { path: '', label: 'Listado de clientes' },
//       { path: '', label: 'Listado de movimientos' },
//       { path: '', label: 'Listado de registros #724' },
//     ]
//   },
// ];

// // Agregamos una función de utilidad para buscar nombres por path
// export const getRouteLabel = (path: string): string => {
//   if (path.includes('/pines')) return 'Gestión de PIN';
//   if (path.includes('/celulares')) return 'Celulares Habilitados';
//   // Buscamos en rutas de primer nivel
//   const staticRoute = adminRoutes.find(r => r.path === path);
//   if (staticRoute) return staticRoute.label;

//   // Buscamos en hijos de menús desplegables
//   for (const route of adminRoutes) {
//     if (route.children) {
//       const child = route.children.find(c => c.path === path);
//       if (child) return child.label;
//     }
//   }
//   return path.split('/').pop() || 'Dashboard';
// };