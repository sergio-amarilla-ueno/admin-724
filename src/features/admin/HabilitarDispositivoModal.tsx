import React from 'react';
import { createPortal } from 'react-dom';
import { X, Smartphone, CheckCircle } from 'lucide-react';
import { useKeyDown } from '../../../hooks/useKeyDown';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const HabilitarDispositivoModal = ({ isOpen, onClose }: Props) => {
  useKeyDown('Escape', onClose);
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/40 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 animate-in zoom-in-95 duration-200">
        
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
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
              <select className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-slate-800">
                <option>Tigo</option>
                <option>Personal</option>
                <option>Claro</option>
                <option>Vox</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nro. Celular</label>
              <input type="text" placeholder="098xxxxxxxx" className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-slate-800" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Módulo Asignado (ID)</label>
            <input type="text" placeholder="MOD-XXXX" className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-slate-800" />
          </div>

          <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex items-start gap-3">
            <input type="checkbox" id="terms" className="mt-1 accent-emerald-600" />
            <label htmlFor="terms" className="text-xs text-emerald-800 leading-tight">
              Confirmo que el cliente ha autorizado la vinculación de este número para servicios de telefonía y visión móvil.
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-50">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-800">
              Cancelar
            </button>
            <button type="button" className="flex items-center gap-2 px-6 py-2 text-sm font-bold text-white bg-[#0f172a] rounded-lg hover:bg-slate-800 shadow-sm transition-all">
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

export default HabilitarDispositivoModal;