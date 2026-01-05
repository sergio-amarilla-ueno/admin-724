import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  KeyRound, 
  MoreHorizontal, 
  Calendar, 
  ShieldCheck,
  X,
  RefreshCcw
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';

// Source de datos
import { pinesData } from './data/pinesData';
// Hook para la tecla Escape
import { useKeyDown } from '../../hooks/useKeyDown';

// --- COMPONENTE MODAL (INTERNO PARA ESTE ARCHIVO O EXTRAER SI SE REUTILIZA) ---
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  clientName: string;
}

const GenerarPinModal = ({ isOpen, onClose, clientName }: ModalProps) => {
  useKeyDown('Escape', onClose);
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/40 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white">
          <h2 className="text-lg font-bold text-[#0f172a] flex items-center gap-2">
            <ShieldCheck size={20} className="text-blue-600" />
            Nuevo PIN de Seguridad
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400">
            <X size={20} />
          </button>
        </div>

        <form className="p-6 space-y-6">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest mb-1">Cliente Beneficiario</p>
            <p className="text-sm font-bold text-blue-900">{clientName}</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Método de Envío</label>
              <select className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-[#0f172a]">
                <option>SMS al Celular Titular</option>
                <option>Correo Electrónico</option>
                <option>Token por App</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Validez temporal</label>
              <select className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-[#0f172a]">
                <option>24 Horas</option>
                <option>48 Horas</option>
                <option>7 Días</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-800">
              Cancelar
            </button>
            <button type="button" className="flex items-center gap-2 px-6 py-2 text-sm font-bold text-white bg-[#0f172a] rounded-lg hover:bg-slate-800 transition-all">
              <RefreshCcw size={16} />
              Generar PIN
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

// --- COMPONENTE PRINCIPAL ---
const GestionPin = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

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
            <div className="hidden sm:flex h-12 w-12 rounded-xl bg-slate-50 border border-slate-200 items-center justify-center text-slate-400">
              <KeyRound size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Historial de Pines</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs font-medium text-slate-500">Cliente:</span>
                <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">Juan Pérez</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase ml-2">Doc: 4521880</span>
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-[#0f172a] text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-sm hover:bg-slate-800 transition-all active:scale-95"
          >
            <Plus size={18} />
            Generar Nuevo PIN
          </button>
        </div>
      </div>

      {/* TABLA DE PINES */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Referencia</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Documento</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Fecha y Hora</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Estado</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Responsable</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pinesData.map((pin) => (
                <tr key={pin.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-center">
                    <span className="font-mono text-[11px] text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                      {pin.nroPersona}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">{pin.tipoDoc}: {pin.nroDoc}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <Calendar size={14} className="text-slate-300" />
                      <div>
                        <div className="text-xs font-bold text-slate-800">{pin.fecha}</div>
                        <div className="text-[10px] text-slate-400 font-mono italic">{pin.hora}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase border shadow-sm ${
                      pin.estado === 'Activo' 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}>
                      {pin.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-600 border border-slate-200">
                        {pin.usuarioActivo.substring(0, 2).toUpperCase()}
                      </div>
                      <span className="text-xs font-medium text-slate-700">{pin.usuarioActivo}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RENDER DEL MODAL */}
      <GenerarPinModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        clientName="Juan Pérez" 
      />
    </div>
  );
};

export default GestionPin;