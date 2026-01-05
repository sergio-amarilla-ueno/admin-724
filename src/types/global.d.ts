import { LucideIcon } from 'lucide-react';

// Tipo para las rutas de navegación, útil para el Sidebar
export type Route = {
  path: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean; // Para rutas exactas, como el dashboard principal
};

// Puedes añadir más tipos globales aquí a medida que los necesites
// Por ejemplo, para la autenticación, datos de usuario, etc.