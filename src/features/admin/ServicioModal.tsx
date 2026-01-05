import { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { createPortal } from 'react-dom';
import { useKeyDown } from '../../hooks/useKeyDown';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialData?: any;
  onSave: (data: any) => Promise<void>; // Nueva prop para la lógica de API
}

const ServicioModal = ({ isOpen, onClose, initialData, onSave }: Props) => {
  useKeyDown('Escape', onClose);
  
  // --- ESTADO DEL FORMULARIO ---
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    persona: 'Física',
    nombre_apellido: '',
    tipo_doc: 'CI',
    nro_doc: '',
    nro_celular: '',
    cac: '',
    estado: 'Activo'
  });

  // --- EFECTO: CARGAR DATOS SI ES EDICIÓN ---
  useEffect(() => {
    if (initialData) {
      setFormData({
        persona: initialData.persona || 'Física',
        nombre_apellido: initialData.nombre_apellido || '',
        tipo_doc: initialData.tipo_doc || 'CI',
        nro_doc: initialData.nro_doc || '',
        nro_celular: initialData.nro_celular || '',
        cac: initialData.cac || '',
        estado: initialData.estado || 'Activo'
      });
    } else {
      // Resetear si es nuevo
      setFormData({
        persona: 'Física', nombre_apellido: '', tipo_doc: 'CI',
        nro_doc: '', nro_celular: '', cac: '', estado: 'Activo'
      });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const isEdit = !!initialData;

  // --- MANEJADOR DE ENVÍO ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave(formData); // Ejecuta createServicio o updateServicio
      onClose(); // Cierra el modal solo si la API responde bien
    } catch (error) {
      alert("Error al procesar la solicitud." + error);
    } finally {
      setLoading(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/40 animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-slate-200">
        
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <h2 className="text-lg font-bold text-slate-800">
            {isEdit ? 'Modificar Registro Cliente' : 'Nuevo Registro de Cliente'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-400">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Tipo Persona */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo Persona</label>
              <select 
                value={formData.persona}
                onChange={(e) => setFormData({...formData, persona: e.target.value})}
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800 transition-all"
              >
                <option value="Física">Física</option>
                <option value="Jurídica">Jurídica</option>
              </select>
            </div>

            {/* Nombre y Apellido */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre y Apellido</label>
              <input 
                required
                value={formData.nombre_apellido}
                onChange={(e) => setFormData({...formData, nombre_apellido: e.target.value})}
                type="text" 
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800" 
                placeholder="Ej. Juan Pérez"
              />
            </div>

            {/* Tipo Doc */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo Documento</label>
              <select 
                value={formData.tipo_doc}
                onChange={(e) => setFormData({...formData, tipo_doc: e.target.value})}
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800 transition-all"
              >
                <option value="CI">CI</option>
                <option value="RUC">RUC</option>
                <option value="Pasaporte">Pasaporte</option>
              </select>
            </div>

            {/* Nro Doc */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nro. de Documento</label>
              <input 
                required
                value={formData.nro_doc}
                onChange={(e) => setFormData({...formData, nro_doc: e.target.value})}
                type="text" 
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800" 
              />
            </div>

            {/* Celular */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nro. Celular</label>
              <input 
                required
                value={formData.nro_celular}
                onChange={(e) => setFormData({...formData, nro_celular: e.target.value})}
                type="text" 
                placeholder="0982xxxxxx" 
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800" 
              />
            </div>

            {/* CAC */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">CAC (Sucursal)</label>
              <input 
                value={formData.cac}
                onChange={(e) => setFormData({...formData, cac: e.target.value})}
                type="text" 
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-slate-800/20 focus:border-slate-800" 
              />
            </div>
          </div>

          {/* Switch de Estado */}
          <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
             <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  id="estado" 
                  checked={formData.estado === 'Activo'} 
                  onChange={(e) => setFormData({...formData, estado: e.target.checked ? 'Activo' : 'Inactivo'})}
                  className="w-4 h-4 accent-[#2BD791]" 
                />
                <label htmlFor="estado" className="text-sm font-semibold text-emerald-900">Usuario Activo</label>
             </div>
          </div>

          {/* Footer del Modal */}
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button 
              type="button"
              disabled={loading}
              onClick={onClose}
              className="px-6 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              Cancelar
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white bg-[#0f172a] hover:bg-slate-800 rounded-lg shadow-lg shadow-slate-200 transition-all active:scale-95 disabled:opacity-70"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {isEdit ? 'Guardar Cambios' : 'Crear Registro'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default ServicioModal;