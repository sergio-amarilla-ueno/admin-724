import { AlertTriangle } from 'lucide-react';
import { createPortal } from 'react-dom'; // 1. Importamos el Portal
import { useKeyDown } from '../../../hooks/useKeyDown';

export const DeleteModal = ({ isOpen, onClose, onConfirm, itemName }: any) => {
  // Si no está abierto, no renderizamos nada
  useKeyDown('Escape', onClose);
  if (!isOpen) return null;

  // 2. Usamos createPortal para enviarlo al body
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/40 animate-in fade-in duration-300">
      
      {/* Fondo clicable para cerrar opcionalmente */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Caja del Modal */}
      <div className="relative bg-white p-8 rounded-2xl max-w-sm w-full shadow-2xl text-center animate-in zoom-in-95 duration-200 border border-slate-100">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle size={32} />
        </div>
        
        <h3 className="text-xl font-bold text-slate-900 mb-2">¿Confirmar eliminación?</h3>
        
        <p className="text-slate-500 text-sm mb-8 leading-relaxed">
          Estás por eliminar a <span className="font-bold text-slate-800">{itemName}</span>. 
          Esta acción no se puede deshacer.
        </p>

        <div className="flex gap-3">
          <button 
            onClick={onClose} 
            className="flex-1 py-2.5 font-semibold text-slate-500 hover:bg-slate-100 rounded-xl transition-colors border border-transparent"
          >
            Cancelar
          </button>
          <button 
            onClick={onConfirm} 
            className="flex-1 py-2.5 font-bold text-white bg-red-500 hover:bg-red-600 rounded-xl shadow-lg shadow-red-200 transition-all active:scale-95"
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>,
    document.body // 3. Destino del Portal
  );
}; 