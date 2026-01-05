import React from 'react';
import { createPortal } from 'react-dom';
import { X, ShieldCheck, RefreshCcw } from 'lucide-react';
import { useKeyDown } from '../../../hooks/useKeyDown';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  clientName: string;
}

const GenerarPinModal = ({ isOpen, onClose, clientName }: Props) => {
  useKeyDown('Escape', onClose);
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/40 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <ShieldCheck size={20} className="text-blue-600" />
            Nuevo PIN de Seguridad
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400">
            <X size={20} />
          </button>
        </div>

        <form className="p-6 space-y-6">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">Cliente Destino</p>
            <p className="text-sm font-bold text-blue-900">{clientName}</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Método de Entrega</label>
              <select className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-slate-800">
                <option>SMS al Celular Titular</option>
                <option>Correo Electrónico</option>
                <option>Impresión Física (Cajero/CAC)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expiración</label>
              <select className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-slate-800">
                <option>24 Horas</option>
                <option>48 Horas</option>
                <option>7 Dias</option>
                <option>Nunca (Permanente)</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-50">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-800">
              Cancelar
            </button>
            <button type="button" className="flex items-center gap-2 px-6 py-2 text-sm font-bold text-white bg-[#0f172a] rounded-lg hover:bg-slate-800 shadow-sm transition-all">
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

export default GenerarPinModal;