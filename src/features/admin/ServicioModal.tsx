import { X } from 'lucide-react';
import { createPortal } from 'react-dom'; // 1. Importación necesaria
import { useKeyDown } from '../../hooks/useKeyDown';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialData?: any;
}

const ServicioModal = ({ isOpen, onClose, initialData }: Props) => {
  
  useKeyDown('Escape', onClose);
  // Si no está abierto, no renderizamos nada
  if (!isOpen) return null;

  const isEdit = !!initialData;

  // 2. Usamos createPortal para que se renderice al final del <body>
  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/40 animate-in fade-in duration-300">
      
      {/* Contenedor del Modal */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-200">
        
        {/* Header del Modal */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800">
            {isEdit ? 'Modificar Registro Cliente' : 'Nuevo Registro de Cliente'}
          </h2>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400"
          >
            <X size={20} />
          </button>
        </div>

        {/* Formulario */}
        <form className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo Persona</label>
              <select className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800 transition-all">
                <option>Física</option>
                <option>Jurídica</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre y Apellido</label>
              <input 
                defaultValue={initialData?.nombreApellido}
                type="text" 
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800" 
                placeholder="Ej. Juan Pérez"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo Documento</label>
              <select className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800 transition-all">
                <option>CI</option>
                <option>RUC</option>
                <option>Pasaporte</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nro. de Documento</label>
              <input 
                defaultValue={initialData?.nroDoc}
                type="text" 
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nro. Celular</label>
              <input 
                defaultValue={initialData?.nroCelular}
                type="text" 
                placeholder="0982xxxxxx" 
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800" 
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">CAC (Sucursal)</label>
              <input 
                defaultValue={initialData?.cac}
                type="text" 
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800" 
              />
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
             <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="estado" 
                  defaultChecked={initialData?.estado === 'Activo'} 
                  className="w-4 h-4 accent-[#2BD791]" 
                />
                <label htmlFor="estado" className="text-sm font-semibold text-emerald-900">Usuario Activo</label>
             </div>
          </div>

          {/* Footer del Modal */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button 
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="button"
              className="px-6 py-2.5 text-sm font-bold text-white bg-[#0f172a] hover:bg-slate-800 rounded-lg shadow-lg shadow-slate-200 transition-all active:scale-95"
            >
              {isEdit ? 'Guardar Cambios' : 'Crear Registro'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body // 3. Destino del Portal
  );
};

export default ServicioModal;