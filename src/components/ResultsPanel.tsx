import { Download, Save, RotateCcw } from 'lucide-react';
import type { ResultadoCotizacion } from '../types';
import { formatUSD } from '../utils/calculations';
import { exportarPDF } from '../utils/pdf';

interface Props {
  resultado: ResultadoCotizacion | null;
  onSave: () => void;
  onReset: () => void;
}

function TaxRow({ label, value, highlight = false, sublabel }: { label: string; value: number; highlight?: boolean; sublabel?: string }) {
  return (
    <div className={`flex justify-between items-center py-2 px-3 rounded-lg ${highlight ? 'bg-blue-50' : 'hover:bg-slate-50'}`}>
      <div>
        <span className={`text-sm ${highlight ? 'font-semibold text-blue-800' : 'text-slate-600'}`}>{label}</span>
        {sublabel && <span className="text-xs text-slate-400 ml-1">({sublabel})</span>}
      </div>
      <span className={`text-sm font-semibold tabular-nums ${highlight ? 'text-blue-800' : 'text-slate-800'}`}>
        {formatUSD(value)}
      </span>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="px-3 pt-3 pb-1">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{title}</p>
    </div>
  );
}

export function ResultsPanel({ resultado, onSave, onReset }: Props) {
  if (!resultado) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center">
        <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">📦</span>
        </div>
        <h3 className="text-slate-700 font-semibold mb-2">Sin resultados aún</h3>
        <p className="text-sm text-slate-500">Completa los datos del producto y haz clic en "Calcular" para ver el desglose de impuestos.</p>
      </div>
    );
  }

  const r = resultado;
  const efectivaTributos = r.totalCIF > 0 ? (r.totalTributos / r.totalCIF) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-5 text-white shadow-lg">
        <p className="text-blue-200 text-sm font-medium mb-1">Costo Total de Importación</p>
        <p className="text-4xl font-bold tabular-nums">{formatUSD(r.costoTotal)}</p>
        <p className="text-blue-200 text-xs mt-2">
          Tasa efectiva de tributos: {efectivaTributos.toFixed(1)}% sobre CIF
        </p>
      </div>

      {/* Desglose */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800">Desglose de Costos</h3>
        </div>
        <div className="p-2 space-y-0.5">
          <SectionHeader title="Base imponible" />
          <TaxRow label="Valor FOB" value={r.totalFOB} />
          <TaxRow label="Flete internacional" value={r.totalFlete} />
          <TaxRow label="Seguro" value={r.totalSeguro} />
          <TaxRow label="Valor CIF" value={r.totalCIF} highlight />

          <SectionHeader title="Tributos al comercio exterior" />
          <TaxRow
            label="Ad Valorem"
            value={r.totalAdValorem}
            sublabel={r.productos.length === 1 ? `${r.productos[0].hsInfo?.adValorem ?? 0}%` : 'promedio ponderado'}
          />
          <TaxRow label="FODINFA" value={r.totalFODINFA} sublabel="0.5% del CIF" />
          {r.totalICE > 0 && <TaxRow label="ICE" value={r.totalICE} />}
          {r.totalSalvaguardia > 0 && <TaxRow label="Salvaguardia" value={r.totalSalvaguardia} />}
          <TaxRow label="IVA" value={r.totalIVA} sublabel="15%" />
          <TaxRow label="Total Tributos" value={r.totalTributos} highlight />

          {r.totalCostosAdicionales > 0 && (
            <>
              <SectionHeader title="Costos adicionales" />
              {r.cotizacion.costosAdicionales.map(c => (
                <TaxRow
                  key={c.id}
                  label={c.descripcion}
                  value={c.tipo === 'fijo' ? c.monto : r.totalCIF * c.monto / 100}
                />
              ))}
              <TaxRow label="Total Adicionales" value={r.totalCostosAdicionales} highlight />
            </>
          )}
        </div>

        <div className="border-t border-slate-200 px-4 py-4 bg-slate-50">
          <div className="flex justify-between items-center">
            <span className="font-bold text-slate-800">COSTO TOTAL</span>
            <span className="text-2xl font-bold text-blue-700 tabular-nums">{formatUSD(r.costoTotal)}</span>
          </div>
        </div>
      </div>

      {/* Por producto */}
      {r.productos.length > 1 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100">
            <h3 className="font-semibold text-slate-800">Por Producto</h3>
          </div>
          <div className="divide-y divide-slate-100">
            {r.productos.map((p, i) => (
              <div key={p.producto.id} className="px-4 py-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">
                      {i + 1}. {p.producto.descripcion || `Producto ${i + 1}`}
                    </p>
                    <p className="text-xs text-slate-400 font-mono">{p.producto.hsCode}</p>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <p className="text-sm font-bold text-slate-800">{formatUSD(p.totalCIF)}</p>
                    <p className="text-xs text-slate-500">Unit: {formatUSD(p.costoUnitario)}</p>
                  </div>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-1 text-xs">
                  <div className="bg-slate-50 rounded px-2 py-1">
                    <span className="text-slate-500">CIF:</span>
                    <span className="font-medium ml-1 text-slate-700">{formatUSD(p.cif)}</span>
                  </div>
                  <div className="bg-amber-50 rounded px-2 py-1">
                    <span className="text-amber-600">AV:</span>
                    <span className="font-medium ml-1 text-amber-800">{formatUSD(p.adValorem)}</span>
                  </div>
                  <div className="bg-purple-50 rounded px-2 py-1">
                    <span className="text-purple-600">IVA:</span>
                    <span className="font-medium ml-1 text-purple-800">{formatUSD(p.iva)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Acciones */}
      <div className="grid grid-cols-3 gap-3">
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Nueva
        </button>
        <button
          onClick={onSave}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors"
        >
          <Save className="w-4 h-4" />
          Guardar
        </button>
        <button
          onClick={() => exportarPDF(resultado)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          PDF
        </button>
      </div>
    </div>
  );
}
