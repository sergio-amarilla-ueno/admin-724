import React, { useState } from 'react';
import { adminRoutes } from '../routes';
import NavLink from '../components/ui/NavLink';
import SidebarItem from '../components/ui/SidebarItem';

const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`
      bg-[#0f172a] transition-all duration-300 ease-in-out flex flex-col h-full border-r border-slate-800
      ${collapsed ? 'w-20' : 'w-72'}
    `}>
      {/* Logo Section */}
      <div className="h-16 flex items-center px-6 mb-4 border-b border-slate-800/50">
         <div className="flex items-center gap-3">
          <div className="h-7 w-7 rounded bg-brand flex items-center justify-center shadow-[0_0_15px_rgba(43,215,145,0.2)]">
            <div className="h-3 w-3 bg-white rounded-full" />
          </div>
          {!collapsed && <span className="text-white font-bold tracking-tight">PLATFORM_X</span>}
        </div>
      </div>

      {/* Nav Section */}
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
        {adminRoutes.map((route, index) => (
          <SidebarItem key={index} item={route} collapsed={collapsed} />
        ))}
      </nav>

      {/* Footer / Logout Quick Access */}
      {!collapsed && (
        <div className="p-4 bg-slate-900/50 border-t border-slate-800">
          <div className="flex items-center gap-3 px-2">
            <div className="h-2 w-2 rounded-full bg-brand animate-pulse" />
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Server: Production</span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;