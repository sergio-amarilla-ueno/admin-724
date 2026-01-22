import { Signal, MoreHorizontal, User } from 'lucide-react';

// Simulamos una interfaz basada en tu estilo
interface DataItem {
  id: number;
  nombre: string;
  referencia: string;
  valor: string;
  estado: 'ACT' | 'INA';
}

const dataMock: DataItem[] = [
  { id: 1, nombre: "JOSE CONCEPCION", referencia: "CI: 2536264", valor: "0981130425", estado: 'ACT' },
  { id: 2, nombre: "MARIA PEDRAZA", referencia: "CI: 1234567", valor: "0971222333", estado: 'INA' },
];

const ConsultaMovimientosPorCliente = () => {
  return (
    <div className="w-full space-y-4">
      {/* Contenedor con borde y sombra usando tus variables de superficie */}
      <div className="bg-white border border-[var(--color-surface-200)] rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              {/* Header usando surface-50 del tema */}
              <tr className="bg-[var(--color-surface-50)] border-b border-[var(--color-surface-200)]">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Información</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Referencia</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Valor</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Estado</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Acción</th>
              </tr>
            </thead>
            
            <tbody className="divide-y divide-[var(--color-surface-100)]">
              {dataMock.map((item) => (
                <tr key={item.id} className="hover:bg-[var(--color-surface-50)] transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-[var(--color-brand)]/10 flex items-center justify-center text-[var(--color-brand-dark)]">
                        <User size={16} />
                      </div>
                      <span className="text-sm font-bold text-[var(--color-surface-900)] uppercase">
                        {item.nombre}
                      </span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 text-center">
                    <span className="text-[11px] font-mono font-bold text-slate-500 bg-[var(--color-surface-100)] px-2 py-1 rounded">
                      {item.referencia}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-2 text-sm text-slate-600 font-medium">
                      <Signal size={14} className="text-[var(--color-brand)]" />
                      {item.valor}
                    </div>
                  </td>

                  <td className="px-6 py-4 text-center">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase border shadow-sm ${
                      item.estado === 'ACT' 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                      : 'bg-slate-50 text-slate-400 border-slate-200'
                    }`}>
                      {item.estado}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-white rounded-full border border-transparent hover:border-[var(--color-surface-200)] text-slate-400 hover:text-[var(--color-brand-dark)] transition-all">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ConsultaMovimientosPorCliente;