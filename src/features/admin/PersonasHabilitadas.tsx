import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Smartphone, 
  KeyRound, 
  BarChart3, 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  Loader2,
  AlertCircle
} from 'lucide-react';

import { useServicios } from './hooks/useServicios';
import { useTgoper } from './hooks/useTgoper';
import ServicioModal from './ServicioModal';
import { DeleteModal } from './DeleteModal';

const ITEMS_PER_PAGE = 10;

const PersonasHabilitadas = () => {
  const navigate = useNavigate();
  
  const { 
    // data: serviciosData, // Ya no filtramos localmente, usamos Tgoper
    error: errorServicios, 
    refresh, 
    createServicio,
    updateServicio,
    deleteServicio
  } = useServicios();

  const {
    loading,
    error: errorTgoper,
    data: fetchTgoper,
    totalCount,
    refresh: getPageData
  } = useTgoper();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  useEffect(() => {
    getPageData(currentPage, ITEMS_PER_PAGE);
  }, [currentPage, getPageData]);

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);  
  const handleAdd = () => {
    setSelectedItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: any) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleDelete = (item: any) => {
    setSelectedItem(item);
    setIsDeleteOpen(true);
  };

  const confirmDelete = async () => {
    try {
      if (selectedItem?.tgopernro) {
        await deleteServicio(selectedItem.tgopernro);
        setIsDeleteOpen(false);
        setSelectedItem(null);
        getPageData(currentPage, ITEMS_PER_PAGE); // Refrescar tras borrar
      }
    } catch (error) {
      console.error("Error al eliminar:", error);
      alert("No se pudo eliminar el registro");
    }
  };

  if (loading && fetchTgoper.length === 0) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
      <Loader2 className="animate-spin text-brand" size={48} />
      <p className="text-slate-500 font-medium animate-pulse">Consultando base de datos...</p>
    </div>
  );

  const finalError = errorServicios || errorTgoper;
  if (finalError) return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center bg-red-50 rounded-3xl border border-red-100">
      <AlertCircle className="text-red-500 mb-4" size={48} />
      <h3 className="text-lg font-bold text-red-900">Error de conexión</h3>
      <p className="text-red-600 mb-6">{finalError}</p>
      <button onClick={() => getPageData(1, ITEMS_PER_PAGE)} className="bg-red-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-700 transition-all">
        Reintentar conexión
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Personas Habilitadas</h1>
          <p className="text-sm text-slate-500">Listado de usuarios de #724 ({totalCount} registros)</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar cliente o celular..." 
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand/30 focus:border-brand w-64 outline-none transition-all bg-white"
            />
          </div>
          <button 
            onClick={handleAdd}
            className="flex items-center gap-2 bg-brand-dark text-white px-3 py-2.5 rounded-xl font-bold shadow-lg shadow-brand/20 hover:bg-brand hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="relative overflow-x-auto">
          {loading && (
            <div className="absolute inset-0 bg-white/40 z-10 flex items-center justify-center backdrop-blur-[1px]">
               <Loader2 className="animate-spin text-brand" size={32} />
            </div>
          )}
          
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Acciones P/C/T</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">ID Persona</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Tipo Doc.</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Celular</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Nombre y Apellido</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Estado</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">CAC</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest text-right">Edición</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {fetchTgoper.length > 0 ? (
                fetchTgoper.map((item) => (
                  <tr key={item.tgopernro} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex gap-1.5">
                        <button 
                          title="PIN" 
                          onClick={() => navigate(`/admin/servicios-clientes/${item.tgopernro}/pines`)}
                          className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-brand hover:border-brand/30 hover:shadow-sm transition-all"
                        >
                          <KeyRound size={15} />
                        </button>
                        <button 
                          title="Celular" 
                          onClick={() => navigate(`/admin/servicios-clientes/${item.tgopernro}/celulares`)}
                          className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-brand hover:border-brand/30 hover:shadow-sm transition-all"
                        >
                          <Smartphone size={15} />
                        </button>
                        <button title="Topes" className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-brand hover:border-brand/30 hover:shadow-sm transition-all">
                          <BarChart3 size={15} />
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-slate-700">{item.tgopernro}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-slate-800">{item.tgotpdoc} : {parseInt(item.tgodoc)}</div>
                      <div className="text-[10px] text-slate-400">
                        {item.tgotpdoc === 'CI' ? 'Física' : 'Jurídica'}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="text-sm font-medium text-slate-800">
                        {item.primercelular !== '' ? item.primercelular : <div className="text-[10px] text-slate-400 font-medium uppercase">None</div>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-[10px] text-slate-400 font-medium uppercase">{item.tgonombre}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                        item.tgoestado === 'ACP' 
                        ? 'bg-brand/10 text-brand-dark border-brand/20' 
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                      }`}>
                        {item.tgoestado}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                      <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded text-slate-600">{item.tgopercac}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleEdit(item)} className="p-2 text-slate-400 hover:text-brand hover:bg-brand/5 rounded-lg transition-all">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => handleDelete(item)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-slate-400 italic">
                    No se encontraron registros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER / PAGINACIÓN BASADA EN API */}
        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-200 flex items-center justify-between">
          <div className="text-xs text-slate-500 font-medium">
            Mostrando página <span className="text-slate-900">{currentPage}</span> de <span className="text-slate-900">{totalPages || 1}</span> ({totalCount} registros)
          </div>
          
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1 || loading}
              className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            
            <div className="flex gap-1 mx-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  disabled={loading}
                  className={`w-9 h-9 rounded-xl text-xs font-bold transition-all ${
                    currentPage === i + 1 
                      ? 'bg-brand text-white shadow-lg shadow-brand/30 scale-110' 
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-brand/40 hover:text-brand'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0 || loading}
              className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <ServicioModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialData={selectedItem}
        onSave={async (formData) => {
          if (selectedItem) {
            await updateServicio({ ...formData, id: selectedItem.tgopernro });
          } else {
            await createServicio(formData);
          }
          getPageData(currentPage, ITEMS_PER_PAGE); // Refrescar vista
        }}
      />
      
      <DeleteModal 
        isOpen={isDeleteOpen} 
        onClose={() => setIsDeleteOpen(false)} 
        onConfirm={confirmDelete}
        itemName={selectedItem?.tgonombre} 
      />
    </div>
  );
};

export default PersonasHabilitadas;