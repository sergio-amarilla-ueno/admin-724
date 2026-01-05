import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { getRouteLabel } from '../../routes';

const Breadcrumbs: React.FC = () => {
  const { pathname } = useLocation();
  
  // Convertimos "/admin/servicios-clientes" en ["admin", "servicios-clientes"]
  const pathnames = pathname.split('/').filter((x) => x);

  return (
    <nav className="flex items-center space-x-2 text-sm font-medium">
      <Link 
        to="/" 
        className="text-slate-400 hover:text-brand transition-colors flex items-center gap-1"
      >
        <Home size={14} />
        <span className="hidden md:inline">Inicio</span>
      </Link>

      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const label = getRouteLabel(to);

        return (
          <React.Fragment key={to}>
            <ChevronRight size={14} className="text-slate-300" />
            {last ? (
              <span className="text-slate-900 font-semibold truncate max-w-[150px] md:max-w-none">
                {label}
              </span>
            ) : (
              <Link 
                to={to} 
                className="text-slate-400 hover:text-brand transition-colors whitespace-nowrap"
              >
                {label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;