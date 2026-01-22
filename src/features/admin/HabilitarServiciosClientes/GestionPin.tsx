import { useState, useEffect} from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, KeyRound, Loader2, MoreHorizontal, Calendar, ShieldCheck, X, RefreshCcw, Plus } from 'lucide-react';
import { getTgopin, type Tgopin } from './hooks/useTgopin'
import { getTgoperPernro, type Tgoper } from './hooks/useTgoper'

const GestionPin = () => {
  
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [pinHabilitados, setPinHabilitados] = useState<Tgopin[]>([]);
  const [tgoperPernro, setTgoperPernro] = useState<Tgoper | null>(null);
  const [loading, setLoading] = useState(true);

  const loadPinHabilitados = async () => {
    setLoading(true);
    try {
      const dataTgoper = await getTgoperPernro(Number(id));
      setTgoperPernro(dataTgoper);
      const data = await getTgopin(Number(id));
      setPinHabilitados(data);
    } catch (e) { console.error(e); }
    finally { 
      setLoading(false); 
    }
  };

  useEffect(() => { loadPinHabilitados(); }, []);

  if (loading && pinHabilitados.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
      <Loader2 className="animate-spin text-brand" size={48} />
      <p className="text-slate-500 font-medium animate-pulse">Consultando base de datos...</p>
    </div>
  );
  
  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500">
      
      {/* CABECERA */}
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
              <KeyRound className="text-brand" size={20} />
            </div>
            <div>
              <p className="text font-bold text-slate-700 tracking-tight">Trabajar c/Pin de Acceso</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs font-medium text-slate-500">{tgoperPernro?.tgonombre}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase ml-2">COD: {tgoperPernro?.tgopernro}</span>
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
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nro. Persona</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tipo y Nro. Doc.</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fecha Actual</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hora Actual</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Estado Pin</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Usuario Act.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">

              {!loading && pinHabilitados.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-10 text-slate-500">
                    No se encontraron registros
                  </td>
                </tr>
              ) : null}

              {pinHabilitados.map((pin) => (
                <tr key={pin.tgofchact} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-[11px] text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                      {pin.tgopernro}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700">{pin.tgopintdc} : {pin.tgopindoc}</td>
                  <td className="px-6 py-4 text-sm text-slate-700">{pin.tgofchact}</td>
                  <td className="px-6 py-4 text-sm text-slate-700">{pin.tgohsact}</td>
                  {/* <td className="px-6 py-4 text-sm text-slate-700">{pin.tgopinest}</td> */}
                  <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase border ${
                        pin.tgopinest === 'ACU' 
                        ? 'bg-brand/10 text-brand-dark border-brand/20' 
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                      }`}>
                        {pin.tgopinest}
                      </span>
                    </td>

                  <td className="px-6 py-4 text-sm text-slate-700">{pin.tgousuact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GestionPin;