import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { Route } from '../../types/global';

interface NavLinkProps {
  route: Route;
  collapsed?: boolean; // Para el estado colapsado del sidebar
}

const NavLink: React.FC<NavLinkProps> = ({ route, collapsed = false }) => {
  const location = useLocation();
  const isActive = location.pathname === route.path;

  return (
    <Link
      to={route.path}
      className={`
        group flex items-center px-3 py-2.5 rounded-md transition-all
        ${isActive 
          ? 'bg-slate-800 text-brand' 
          : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'}
      `}
    >
      <route.icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-brand' : 'group-hover:text-slate-200'}`} />
      {!collapsed && (
        <span className="ml-3 text-sm font-medium tracking-wide">
          {route.label}
        </span>
      )}
    </Link>
  );
};

export default NavLink;