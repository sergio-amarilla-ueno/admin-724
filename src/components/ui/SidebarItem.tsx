import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const SidebarItem = ({ item, collapsed }: any) => {
  const { pathname } = useLocation();
  
  // Función para saber si este item o alguno de sus hijos está activo
  const checkIsActive = () => 
    item.path === pathname || item.children?.some((child: any) => pathname.startsWith(child.path));

  // Inicializamos isOpen basándonos en si la ruta ya es activa
  const [isOpen, setIsOpen] = useState(() => checkIsActive());

  // Efecto para abrir el menú automáticamente si navegamos a un hijo desde fuera (ej. Breadcrumbs)
  useEffect(() => {
    if (checkIsActive() && !collapsed) {
      setIsOpen(true);
    }
  }, [pathname, collapsed]);

  const isActive = checkIsActive();

  if (item.children) {
    return (
      <div className="w-full">
        <button
          onClick={() => !collapsed && setIsOpen(!isOpen)}
          className={`
            w-full flex items-center px-3 py-2.5 rounded-xl transition-all group mb-1
            ${isActive ? 'text-white bg-slate-800/50' : 'text-slate-400 hover:bg-slate-800/30 hover:text-slate-100'}
          `}
        >
          <item.icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-brand' : ''}`} />
          {!collapsed && (
            <>
              <span className="ml-3 text-sm font-medium flex-1 text-left">{item.label}</span>
              <ChevronDown size={14} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </>
          )}
        </button>

        {!collapsed && isOpen && (
          <div className="ml-4 pl-4 border-l border-slate-800 space-y-1 animate-in slide-in-from-top-1 duration-200">
            {item.children.map((child: any) => (
              <Link
                key={child.path}
                to={child.path}
                className={`
                  block py-2 px-3 text-xs rounded-lg transition-colors
                  ${pathname === child.path 
                    ? 'text-brand bg-brand/10 font-bold' 
                    : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800/20'}
                `}
              >
                {child.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      to={item.path}
      className={`
        flex items-center px-3 py-2.5 rounded-xl transition-all mb-1
        ${pathname === item.path ? 'bg-slate-800 text-brand shadow-lg' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'}
      `}
    >
      <item.icon className="h-5 w-5 shrink-0" />
      {!collapsed && <span className="ml-3 text-sm font-medium">{item.label}</span>}
    </Link>
  );
};

export default SidebarItem;


// import React, { useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { ChevronDown } from 'lucide-react';

// const SidebarItem = ({ item, collapsed }: any) => {
//   const { pathname } = useLocation();
//   const [isOpen, setIsOpen] = useState(false);
  
//   const isActive = item.path === pathname || item.children?.some((child: any) => child.path === pathname);

//   // Si tiene hijos, renderiza un acordeón
//   if (item.children) {
//     return (
//       <div className="w-full">
//         <button
//           onClick={() => !collapsed && setIsOpen(!isOpen)}
//           className={`
//             w-full flex items-center px-3 py-2.5 rounded-md transition-all group
//             ${isActive ? 'text-white bg-slate-800/50' : 'text-slate-400 hover:bg-slate-800/30 hover:text-slate-100'}
//           `}
//         >
//           <item.icon className={`h-5 w-5 shrink-0 ${isActive ? 'text-brand' : ''}`} />
//           {!collapsed && (
//             <>
//               <span className="ml-3 text-sm font-medium flex-1 text-left">{item.label}</span>
//               <ChevronDown size={14} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
//             </>
//           )}
//         </button>

//         {!collapsed && isOpen && (
//           <div className="mt-1 ml-4 pl-4 border-l border-slate-800 space-y-1 animate-in slide-in-from-top-1 duration-200">
//             {item.children.map((child: any) => (
//               <Link
//                 key={child.path}
//                 to={child.path}
//                 className={`
//                   block py-2 px-3 text-xs rounded-md transition-colors
//                   ${pathname === child.path 
//                     ? 'text-brand bg-brand/5 font-semibold' 
//                     : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800/20'}
//                 `}
//               >
//                 {child.label}
//               </Link>
//             ))}
//           </div>
//         )}
//       </div>
//     );
//   }

//   // Si es un link simple
//   return (
//     <Link
//       to={item.path}
//       className={`
//         flex items-center px-3 py-2.5 rounded-md transition-all
//         ${pathname === item.path ? 'bg-slate-800 text-brand shadow-sm' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-100'}
//       `}
//     >
//       <item.icon className="h-5 w-5 shrink-0" />
//       {!collapsed && <span className="ml-3 text-sm font-medium">{item.label}</span>}
//     </Link>
//   );
// };

// export default SidebarItem;