import UserMenu from './UserMenu';
import Breadcrumbs from '../components/ui/Breadcrumbs';

const Header: React.FC = () => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40">
      {/* Lado Izquierdo: AHORA DINÁMICO */}
      <div className="flex-1 overflow-hidden mr-4">
        <Breadcrumbs />
      </div>
      
      {/* Lado Derecho */}
      <div className="flex items-center gap-4 shrink-0">
        <button className="p-2 text-slate-400 hover:text-brand transition-colors hidden sm:block">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block" />
        <UserMenu />
      </div>
    </header>
  );
};

export default Header;