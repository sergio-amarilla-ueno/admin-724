import React, { useState } from 'react';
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
  Filter
} from 'lucide-react';

// Importamos los datos y los sub-componentes modales
import { serviciosData } from './data/serviciosClientes';
import ServicioModal from './ServicioModal';
import { DeleteModal } from './DeleteModal';

const ITEMS_PER_PAGE = 10;

const HabilitarServicios = () => {
  // --- ESTADOS ---
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  
  // Estados para Modales
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  // --- LÓGICA DE FILTRADO Y PAGINACIÓN ---
  const filteredData = serviciosData.filter(item => 
    item.nombreApellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.nroDoc.includes(searchTerm) ||
    item.nroCelular.includes(searchTerm)
  );

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentData = filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // --- MANEJADORES DE EVENTOS (HANDLERS) ---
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

  const navigate = useNavigate();

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* HEADER DE LA SECCIÓN */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Habilitar Servicios a Clientes</h1>
          <p className="text-sm text-slate-500">Administración centralizada de servicios, pines y límites de consumo.</p>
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
            className="flex items-center gap-2 bg-brand-dark text-white px-2 py-2 rounded-xl font-bold shadow-lg shadow-brand/20 hover:bg-brand hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Plus size={20} />
          </button>
        </div>
      </div>

      {/* TABLA EMPRESARIAL */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-200">
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Acciones P/C/T</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Documento</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Nombre y Apellido</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest text-center">Líneas</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Estado</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest">CAC</th>
                <th className="px-6 py-4 text-[11px] font-bold text-slate-500 uppercase tracking-widest text-right">Edición</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {currentData.length > 0 ? (
                currentData.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex gap-1.5">
                        {/* <button title="PIN" className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-brand hover:border-brand/30 hover:shadow-sm transition-all">
                          <KeyRound size={15} />
                        </button> */}
                          <button 
                            title="PIN" 
                            onClick={() => navigate(`/admin/servicios-clientes/${item.id}/pines`)} // Navegación con ID
                            className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-brand hover:border-brand/30 hover:shadow-sm transition-all"
                          >
                            <KeyRound size={15} />
                          </button>
                        {/* <button title="Celular" className="p-2 rounded-lg bg-white border border-slate-200 text-slate-400 hover:text-brand hover:border-brand/30 hover:shadow-sm transition-all">
                          <Smartphone size={15} />
                        </button> */}
                          <button 
                            title="Celular" 
                            onClick={() => navigate(`/admin/servicios-clientes/${item.id}/celulares`)}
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
                      <div className="text-sm font-semibold text-slate-700">{item.tipoDoc}: {item.nroDoc}</div>
                      <div className="text-[10px] text-slate-400 font-medium uppercase">{item.persona}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-slate-800">{item.nombreApellido}</div>
                      <div className="text-xs text-slate-400 font-mono">{item.nroCelular}</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-600 text-xs font-bold border border-slate-200">
                        {item.celularesHabilitados}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                        item.estado === 'Activo' 
                        ? 'bg-brand/10 text-brand-dark border-brand/20' 
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                      }`}>
                        {item.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">{item.cac}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleEdit(item)}
                          className="p-2 text-slate-400 hover:text-brand hover:bg-brand/5 rounded-lg transition-all"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(item)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400 italic">
                    No se encontraron registros que coincidan con la búsqueda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER / PAGINACIÓN */}
        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-200 flex items-center justify-between">
          <div className="text-xs text-slate-500 font-medium">
            Página <span className="text-slate-900">{currentPage}</span> de <span className="text-slate-900">{totalPages || 1}</span>
          </div>
          
          <div className="flex items-center gap-1">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            
            <div className="flex gap-1 mx-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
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
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* MODALES MODULARES */}
      <ServicioModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialData={selectedItem} 
      />
      
      <DeleteModal 
        isOpen={isDeleteOpen} 
        onClose={() => setIsDeleteOpen(false)} 
        onConfirm={() => {
          // Aquí iría la lógica de borrar
          setIsDeleteOpen(false);
        }}
        itemName={selectedItem?.nombreApellido} 
      />
    </div>
  );
};

export default HabilitarServicios;