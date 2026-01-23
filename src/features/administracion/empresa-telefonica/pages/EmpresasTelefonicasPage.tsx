import { useState, useMemo, useEffect } from 'react';
import { Users, Plus, Search, ChevronDown } from 'lucide-react';
import type { Tgoemp } from '../types';
import { getTgoemp } from '../services/usetgoemp';

const EmpresasTelefonicasPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [empresas, setEmpresas] = useState<Tgoemp[]>([]);
  const [loading, setLoading] = useState(true);

  const loadEmpresas = async () => {
    try {
      setLoading(true);
      const data = await getTgoemp();
      console.log(data)
      setEmpresas(data);
    } catch (e) { 
      console.error("Error cargando empresas:", e); 
    } finally {
      setLoading(false); 
    }
  };

  useEffect(() => { loadEmpresas(); }, []);

  // Filtrado corregido: busca únicamente en tgoempsrv
  const filteredData = useMemo(() => {
    return empresas.filter((empresa) => 
      empresa.tgoempsrv.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, empresas]);

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500 p-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-white border border-[var(--color-surface-200)] flex items-center justify-center text-[var(--color-brand)] shadow-sm">
            <Users size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-surface-900)] tracking-tight">Empresas Telefónicas</h2>
            <p className="text-xs text-slate-500 font-medium">Gestión de proveedores de servicios</p>
          </div>
        </div>
        <button className="bg-[var(--color-surface-900)] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-800 transition-all active:scale-95 flex items-center gap-2">
          <Plus size={18} /> Nueva Empresa
        </button>
      </div>

      {/* BUSCADOR FIJO POR RAZÓN SOCIAL */}
      <div className="flex flex-col sm:flex-row gap-0 items-center bg-white border border-[var(--color-surface-200)] rounded-xl shadow-sm overflow-hidden">
        <div className="px-4 py-3 bg-[var(--color-surface-50)] border-r border-[var(--color-surface-200)] text-[10px] font-bold uppercase text-slate-400 tracking-widest whitespace-nowrap">
          Buscar por Razón Social
        </div>
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Escriba el nombre de la empresa..." 
            className="w-full pl-12 pr-4 py-3 text-sm focus:outline-none"
          />
        </div>
      </div>

      {/* TABLA */}
      <div className="bg-white border border-[var(--color-surface-200)] rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--color-surface-50)] border-b border-[var(--color-surface-200)]">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID Empresa</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Razón Social</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Routing Number</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Notificación</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Descripción</th>              
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-surface-100)]">
              {loading ? (
                <tr><td colSpan={5} className="p-10 text-center text-sm text-slate-400 italic">Cargando registros...</td></tr>
              ) : filteredData.length > 0 ? (
                filteredData.map((empresa) => (
                  <tr key={empresa.tgoempid} className="hover:bg-[var(--color-surface-50)]/50 transition-colors group">
                    <td className="px-6 py-4 text-center font-mono text-xs text-slate-500">{empresa.tgoempid}</td>
                    <td className="px-6 py-4 text-center text-xs font-bold text-slate-700">{empresa.tgoempsrv}</td>
                    <td className="px-6 py-4 text-center font-mono text-xs text-slate-500">{empresa.tgoempprg}</td>
                    <td className="px-6 py-4 text-center">
                       <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${empresa.tgoenvmsg === 'S' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-50 text-slate-400 border-slate-200'}`}>
                        {empresa.tgoenvmsg === 'S' ? 'ACTIVO' : 'INACTIVO'}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-center text-xs text-slate-500">{empresa.tgoemptel}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="p-10 text-center text-sm text-slate-400 italic">
                    No se encontraron resultados para "{searchTerm}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EmpresasTelefonicasPage;