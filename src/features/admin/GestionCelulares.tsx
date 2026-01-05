import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  Smartphone, 
  MoreVertical, 
  X, 
  CheckCircle, 
  Signal, 
  Shield 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';

// Source de datos
import { celularesData } from './data/celularesData';
// Hook para la tecla Escape
import { useKeyDown } from '../../hooks/useKeyDown';

// --- COMPONENTE MODAL DE HABILITACIÓN ---
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const HabilitarDispositivoModal = ({ isOpen, onClose }: ModalProps) => {
  useKeyDown('Escape', onClose);
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/40 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
          <h2 className="text-lg font-bold text-[#0f172a] flex items-center gap-2">
            <Smartphone size={20} className="text-emerald-600" />
            Habilitar Nuevo Dispositivo
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400">
            <X size={20} />
          </button>
        </div>

        <form className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Operadora</label>
              <select className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-[#0f172a]">
                <option>Tigo</option>
                <option>Personal</option>
                <option>Claro</option>
                <option>Vox</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nro. Celular</label>
              <input type="text" placeholder="0982 000 000" className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-[#0f172a]" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Módulo Asignado (ID)</label>
            <input type="text" placeholder="MOD-8820" className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-[#0f172a]" />
          </div>

          <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex items-start gap-3">
            <input type="checkbox" id="terms" className="mt-1 accent-emerald-600 w-4 h-4" />
            <label htmlFor="terms" className="text-xs text-emerald-800 leading-tight font-medium">
              Confirmo que el cliente ha autorizado la vinculación de este número para servicios de telefonía y visión móvil bajo los términos vigentes.
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-800">
              Cancelar
            </button>
            <button type="button" className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-[#0f172a] rounded-lg hover:bg-slate-800 shadow-sm transition-all active:scale-95">
              <CheckCircle size={16} />
              Habilitar Servicio
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

// --- COMPONENTE PRINCIPAL ---
const GestionCelulares = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6 animate-in slide-in-from-right duration-500">
      
      {/* SECCIÓN DE CABECERA REFINADA */}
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
            <div className="hidden sm:flex h-12 w-12 rounded-xl bg-slate-50 border border-slate-200 items-center justify-center text-slate-400">
              <Smartphone size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Celulares Habilitados</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs font-medium text-slate-500 italic">Cliente activo:</span>
                <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">Juan Pérez</span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase ml-2 tracking-tighter">Cuenta Verificada</span>
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-[#0f172a] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-800 transition-all active:scale-95"
          >
            <Plus size={18} />
            Habilitar Dispositivo
          </button>
        </div>
      </div>

      {/* TABLA DE DISPOSITIVOS */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Emp. ID</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Operadora</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Módulo</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Nro Celular</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Seguridad</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Estado</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {celularesData.map((cel) => (
                <tr key={cel.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-[11px] text-slate-500 font-bold">{cel.empId}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 rounded-md text-xs font-bold text-slate-700">
                      <Signal size={10} className="text-slate-400" />
                      {cel.operadora}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-slate-600">{cel.idModulo}</td>
                  <td className="px-6 py-4 text-center text-sm font-bold text-slate-800 tracking-tight">{cel.nroCelular}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <Shield size={12} className="text-slate-300 mb-0.5" />
                      <span className="text-[10px] font-mono text-slate-400 italic">PIN: {cel.pin}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase border shadow-sm ${
                      cel.estado === 'Habilitado' 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}>
                      {cel.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                     <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-300 hover:text-slate-600 transition-colors">
                        <MoreVertical size={18} />
                     </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RENDER DEL MODAL */}
      <HabilitarDispositivoModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default GestionCelulares;