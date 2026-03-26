import { Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import type { ProductLine } from '../types';
import { HSCodeSearch } from './HSCodeSearch';
import { getHSCode } from '../data/hsCodes';
import { useState } from 'react';

interface Props {
  producto: ProductLine;
  index: number;
  onChange: (p: ProductLine) => void;
  onRemove: () => void;
  canRemove: boolean;
}

export function ProductForm({ producto, index, onChange, onRemove, canRemove }: Props) {
  const [expanded, setExpanded] = useState(true);
  const hsInfo = getHSCode(producto.hsCode);

  const update = (fields: Partial<ProductLine>) => onChange({ ...producto, ...fields });

  return (
    <div className="border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden">
      <div
        className="flex items-center justify-between px-4 py-3 bg-slate-50 cursor-pointer select-none"
        onClick={() => setExpanded(e => !e)}
      >
        <div className="flex items-center gap-3">
          <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
            {index + 1}
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              {producto.descripcion || `Producto ${index + 1}`}
            </p>
            {hsInfo && (
              <p className="text-xs text-slate-500 font-mono">{hsInfo.code} · {hsInfo.adValorem}% Ad Val.</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {canRemove && (
            <button
              onClick={e => { e.stopPropagation(); onRemove(); }}
              className="p-1 text-slate-400 hover:text-red-500 transition-colors"
              title="Eliminar producto"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          {expanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </div>
      </div>

      {expanded && (
        <div className="p-4 space-y-4">
          {/* Descripción y partida */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Descripción del producto</label>
              <input
                type="text"
                value={producto.descripcion}
                onChange={e => update({ descripcion: e.target.value })}
                placeholder="Ej: Laptop Dell XPS 15"
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Cantidad (unidades)</label>
              <input
                type="number"
                min="1"
                value={producto.cantidad}
                onChange={e => update({ cantidad: Math.max(1, parseInt(e.target.value) || 1) })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* HS Code */}
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
              Partida Arancelaria (HS Code)
            </label>
            <HSCodeSearch
              value={producto.hsCode}
              onChange={code => update({ hsCode: code })}
            />
            {hsInfo && (
              <div className="mt-2 p-3 bg-blue-50 border border-blue-100 rounded-lg flex flex-wrap gap-2">
                <span className="text-xs text-blue-800 font-semibold">Impuestos aplicables:</span>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Ad Valorem: {hsInfo.adValorem}%</span>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">FODINFA: {hsInfo.fodinfa ? '0.5%' : 'No aplica'}</span>
                {hsInfo.ice > 0 && <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">ICE: {hsInfo.ice}%</span>}
                {hsInfo.salvaguardia && <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">Salvaguardia: {hsInfo.salvaguardia}%</span>}
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">IVA: 15%</span>
              </div>
            )}
          </div>

          {/* Valores */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Valor FOB (USD)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={producto.fob || ''}
                  onChange={e => update({ fob: parseFloat(e.target.value) || 0 })}
                  placeholder="0.00"
                  className="w-full pl-7 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Flete (USD)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={producto.flete || ''}
                  onChange={e => update({ flete: parseFloat(e.target.value) || 0 })}
                  placeholder="0.00"
                  className="w-full pl-7 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">
                Seguro
                <button
                  type="button"
                  onClick={() => update({ usarPorcentajeSeguro: !producto.usarPorcentajeSeguro })}
                  className="ml-2 text-blue-600 hover:underline normal-case font-normal"
                >
                  ({producto.usarPorcentajeSeguro ? '% FOB → monto fijo' : 'monto fijo → % FOB'})
                </button>
              </label>
              {producto.usarPorcentajeSeguro ? (
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    max="100"
                    value={producto.seguroPorcentaje || ''}
                    onChange={e => update({ seguroPorcentaje: parseFloat(e.target.value) || 0 })}
                    placeholder="0.50"
                    className="w-full pr-8 pl-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">%</span>
                </div>
              ) : (
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">$</span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={producto.seguro || ''}
                    onChange={e => update({ seguro: parseFloat(e.target.value) || 0 })}
                    placeholder="0.00"
                    className="w-full pl-7 pr-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
