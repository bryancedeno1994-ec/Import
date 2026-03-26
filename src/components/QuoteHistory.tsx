import { Trash2, Eye, FileDown, Search } from 'lucide-react';
import { useState } from 'react';
import type { ResultadoCotizacion } from '../types';
import { formatUSD } from '../utils/calculations';
import { exportarPDF } from '../utils/pdf';

interface Props {
  historial: ResultadoCotizacion[];
  onDelete: (id: string) => void;
  onView: (cotizacion: ResultadoCotizacion) => void;
}

export function QuoteHistory({ historial, onDelete, onView }: Props) {
  const [busqueda, setBusqueda] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const filtradas = historial.filter(r =>
    r.cotizacion.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    r.cotizacion.origen.toLowerCase().includes(busqueda.toLowerCase())
  );

  if (historial.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">📋</span>
        </div>
        <h3 className="text-slate-700 font-semibold mb-2">Sin cotizaciones guardadas</h3>
        <p className="text-sm text-slate-500">Tus cotizaciones guardadas aparecerán aquí.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Búsqueda */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={busqueda}
          onChange={e => setBusqueda(e.target.value)}
          placeholder="Buscar cotizaciones..."
          className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-xl border border-slate-200 p-3 text-center shadow-sm">
          <p className="text-2xl font-bold text-blue-600">{historial.length}</p>
          <p className="text-xs text-slate-500 mt-0.5">Cotizaciones</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-3 text-center shadow-sm">
          <p className="text-lg font-bold text-green-600 tabular-nums">
            {formatUSD(historial.reduce((s, r) => s + r.costoTotal, 0))}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">Total acumulado</p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-3 text-center shadow-sm">
          <p className="text-lg font-bold text-purple-600 tabular-nums">
            {formatUSD(historial.reduce((s, r) => s + r.costoTotal, 0) / historial.length)}
          </p>
          <p className="text-xs text-slate-500 mt-0.5">Promedio</p>
        </div>
      </div>

      {/* Lista */}
      <div className="space-y-3">
        {filtradas.map(r => (
          <div key={r.cotizacion.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-slate-800 truncate">
                    {r.cotizacion.nombre || 'Sin nombre'}
                  </h3>
                  <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                    <span>🌍 {r.cotizacion.origen} → {r.cotizacion.destino}</span>
                    <span>📅 {new Date(r.cotizacion.fecha).toLocaleDateString('es-EC')}</span>
                    <span className="bg-slate-100 px-1.5 py-0.5 rounded font-mono">{r.cotizacion.incoterm}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {r.cotizacion.productos.map((p, i) => (
                      <span key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full truncate max-w-[180px]">
                        {p.descripcion || `Producto ${i + 1}`}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-lg font-bold text-blue-700 tabular-nums">{formatUSD(r.costoTotal)}</p>
                  <p className="text-xs text-slate-500">CIF: {formatUSD(r.totalCIF)}</p>
                </div>
              </div>

              {/* Tributos mini */}
              <div className="mt-3 grid grid-cols-4 gap-1.5 text-xs">
                <div className="bg-amber-50 rounded-lg p-2 text-center">
                  <p className="text-amber-600 font-medium">Ad Val.</p>
                  <p className="font-bold text-amber-800 tabular-nums">{formatUSD(r.totalAdValorem)}</p>
                </div>
                <div className="bg-teal-50 rounded-lg p-2 text-center">
                  <p className="text-teal-600 font-medium">FODINFA</p>
                  <p className="font-bold text-teal-800 tabular-nums">{formatUSD(r.totalFODINFA)}</p>
                </div>
                {r.totalICE > 0 ? (
                  <div className="bg-red-50 rounded-lg p-2 text-center">
                    <p className="text-red-600 font-medium">ICE</p>
                    <p className="font-bold text-red-800 tabular-nums">{formatUSD(r.totalICE)}</p>
                  </div>
                ) : (
                  <div className="bg-slate-50 rounded-lg p-2 text-center opacity-40">
                    <p className="text-slate-500 font-medium">ICE</p>
                    <p className="font-bold text-slate-600">$0.00</p>
                  </div>
                )}
                <div className="bg-purple-50 rounded-lg p-2 text-center">
                  <p className="text-purple-600 font-medium">IVA</p>
                  <p className="font-bold text-purple-800 tabular-nums">{formatUSD(r.totalIVA)}</p>
                </div>
              </div>
            </div>

            {/* Acciones */}
            <div className="flex border-t border-slate-100">
              <button
                onClick={() => onView(r)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm text-blue-600 hover:bg-blue-50 transition-colors font-medium"
              >
                <Eye className="w-3.5 h-3.5" />
                Ver / Editar
              </button>
              <div className="w-px bg-slate-100" />
              <button
                onClick={() => exportarPDF(r)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm text-slate-600 hover:bg-slate-50 transition-colors font-medium"
              >
                <FileDown className="w-3.5 h-3.5" />
                PDF
              </button>
              <div className="w-px bg-slate-100" />
              {confirmDelete === r.cotizacion.id ? (
                <div className="flex-1 flex items-center justify-center gap-1">
                  <button
                    onClick={() => { onDelete(r.cotizacion.id); setConfirmDelete(null); }}
                    className="text-xs text-red-600 font-semibold hover:underline px-2"
                  >
                    Confirmar
                  </button>
                  <button
                    onClick={() => setConfirmDelete(null)}
                    className="text-xs text-slate-500 hover:underline px-2"
                  >
                    Cancelar
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmDelete(r.cotizacion.id)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors font-medium"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Eliminar
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filtradas.length === 0 && busqueda && (
        <div className="text-center py-8 text-slate-500 text-sm">
          No se encontraron cotizaciones para "{busqueda}"
        </div>
      )}
    </div>
  );
}
