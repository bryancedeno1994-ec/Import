import { Plus, Trash2, Info } from 'lucide-react';
import type { CostoAdicional } from '../types';
import { formatUSD, generarId } from '../utils/calculations';

interface Props {
  costos: CostoAdicional[];
  totalFOB: number;
  onChange: (costos: CostoAdicional[]) => void;
}

export function CostosAdicionalesPanel({ costos, totalFOB, onChange }: Props) {
  const totalGeneral = costos.reduce((s, c) => s + c.monto, 0);

  const updateMonto = (id: string, monto: number) => {
    onChange(costos.map(c => c.id === id ? { ...c, monto } : c));
  };

  const updateDescripcion = (id: string, descripcion: string) => {
    onChange(costos.map(c => c.id === id ? { ...c, descripcion } : c));
  };

  const agregarPersonalizado = () => {
    const nuevo: CostoAdicional = {
      id: generarId(),
      descripcion: '',
      monto: 0,
      esPersonalizado: true,
    };
    onChange([...costos, nuevo]);
  };

  const eliminar = (id: string) => {
    onChange(costos.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-0">
      {/* Encabezado tabla */}
      <div className="grid grid-cols-12 gap-2 px-3 py-2 bg-slate-100 rounded-t-lg border border-slate-200">
        <div className="col-span-8 text-xs font-bold text-slate-600 uppercase tracking-wide">Concepto</div>
        <div className="col-span-3 text-xs font-bold text-slate-600 uppercase tracking-wide text-right">Valor (USD)</div>
        <div className="col-span-1" />
      </div>

      {/* Filas predefinidas */}
      <div className="border-x border-slate-200 divide-y divide-slate-100">
        {costos.map((costo, idx) => (
          <div
            key={costo.id}
            className={`grid grid-cols-12 gap-2 items-center px-3 py-2 ${
              costo.monto > 0 ? 'bg-blue-50/40' : 'bg-white hover:bg-slate-50'
            } ${costo.esPersonalizado ? 'bg-amber-50/30' : ''}`}
          >
            {/* Descripcion */}
            <div className="col-span-8 flex items-center gap-2">
              <span className="text-xs text-slate-400 w-5 shrink-0 text-right">{idx + 1}.</span>
              {costo.esPersonalizado ? (
                <input
                  type="text"
                  value={costo.descripcion}
                  onChange={e => updateDescripcion(costo.id, e.target.value)}
                  placeholder="Descripción del costo..."
                  className="flex-1 px-2 py-1 border border-amber-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
                />
              ) : (
                <span className={`text-sm leading-tight ${costo.monto > 0 ? 'text-slate-800 font-medium' : 'text-slate-600'}`}>
                  {costo.descripcion}
                </span>
              )}
            </div>

            {/* Monto */}
            <div className="col-span-3 relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">$</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={costo.monto || ''}
                onChange={e => updateMonto(costo.id, parseFloat(e.target.value) || 0)}
                placeholder="0.00"
                className={`w-full pl-6 pr-2 py-1.5 border rounded text-sm text-right focus:outline-none focus:ring-2 focus:ring-blue-500 tabular-nums ${
                  costo.monto > 0
                    ? 'border-blue-300 bg-white text-blue-800 font-semibold'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              />
            </div>

            {/* Eliminar (solo personalizados) */}
            <div className="col-span-1 flex justify-center">
              {costo.esPersonalizado && (
                <button
                  onClick={() => eliminar(costo.id)}
                  className="p-1 text-slate-300 hover:text-red-500 transition-colors"
                  title="Eliminar"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer tabla */}
      <div className="grid grid-cols-12 gap-2 px-3 py-2.5 bg-slate-50 rounded-b-lg border border-slate-200 border-t-slate-300">
        <div className="col-span-8 flex items-center gap-1.5">
          <span className="text-sm font-bold text-slate-700">TOTAL COSTOS ADICIONALES</span>
        </div>
        <div className="col-span-3 text-right">
          <span className={`text-sm font-bold tabular-nums ${totalGeneral > 0 ? 'text-blue-700' : 'text-slate-400'}`}>
            {formatUSD(totalGeneral)}
          </span>
        </div>
        <div className="col-span-1" />
      </div>

      {/* Agregar columna personalizada */}
      <div className="flex items-center justify-between pt-3">
        <button
          onClick={agregarPersonalizado}
          className="flex items-center gap-1.5 text-sm text-amber-600 hover:text-amber-800 font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Agregar otro concepto
        </button>
        {totalFOB > 0 && totalGeneral > 0 && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Info className="w-3.5 h-3.5" />
            <span>Prorrateo por participación FOB de cada producto</span>
          </div>
        )}
      </div>
    </div>
  );
}
