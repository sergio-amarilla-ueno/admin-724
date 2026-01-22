import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Signal, Smartphone, Loader2, MoreVertical, Shield, Plus } from 'lucide-react';
import { getTelHabilitado, type TelHabilitado } from './hooks/useVmperemp'
import { getTgoperPernro, type Tgoper } from './hooks/useTgoper'

const GestionCelulares = () => {
  
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [telHabilitados, setTelHabilitados] = useState<TelHabilitado[]>([]);
  const [tgoper, setTgoper] = useState<Tgoper | null>(null);
  const [loading, setLoading] = useState(true);
  
  const loadTelHabilitados = async () => {
    setLoading(true);
    try {
      const dataTgoper = await getTgoperPernro(Number(id));
      setTgoper(dataTgoper);
      const data = await getTelHabilitado(Number(id));
      setTelHabilitados(data);
    } catch (e) { console.error(e); }
    finally { 
      setLoading(false); 
    }
  };
  
  useEffect(() => { loadTelHabilitados(); }, []);

  if (loading && telHabilitados.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
      <Loader2 className="animate-spin text-brand" size={48} />
      <p className="text-slate-500 font-medium animate-pulse">Consultando base de datos...</p>
    </div>
  );

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500">
      <div className="flex flex-col gap-2">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-[#0f172a] transition-all w-fit group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[11px] font-bold uppercase tracking-widest">Volver a Clientes</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-1">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex h-10 w-10 rounded-xl bg-slate-50 border border-slate-200 items-center justify-center text-slate-400">
              <Smartphone className="text-brand" size={20} />
            </div>
            <div>
              <p className="text font-bold text-slate-700 tracking-tight">Celulares Habilitados</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs font-medium text-slate-500">{tgoper?.tgonombre}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase ml-2">COD: {tgoper?.tgopernro}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Emp. ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Operadora</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Id. Módulo</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Descripcion Modulo</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nro. de celular</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pin</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              
              {!loading && telHabilitados.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-10 text-slate-500">
                    No se encontraron registros
                  </td>
                </tr>
              ) : null}

              {telHabilitados.map((cel) => (
                <tr key={cel.vmcelnr} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-[11px] text-slate-500 font-bold">{cel.vmempid}</td>
                  <td className="px-6 py-4">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 rounded-md text-xs font-bold text-slate-700">
                      <Signal size={10} className="text-slate-400" />
                      {cel.tgoempnom}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-slate-600">{cel.tgoempid}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800 tracking-tight">{cel.vmempnom}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-[13px] font-mono text-slate-800"> {cel.vmcelnr}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800 tracking-tight">{cel.vmempnom}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase border shadow-sm ${
                      cel.vmcelest === 'A' 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}>
                      {cel.vmcelest}
                    </span>
                  </td>
                  
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GestionCelulares;