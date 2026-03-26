import { Download, Save, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { ResultadoCotizacion, ResultadoProducto } from '../types';
import { formatUSD } from '../utils/calculations';
import { exportarPDF } from '../utils/pdf';

interface Props {
  resultado: ResultadoCotizacion | null;
  onSave: () => void;
  onReset: () => void;
}

function TaxRow({ label, value, highlight = false, sublabel }: {
  label: string; value: number; highlight?: boolean; sublabel?: string;
}) {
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

function ProductoDetalle({ p, index }: { p: ResultadoProducto; index: number }) {
  const [open, setOpen] = useState(false);
  const prorateosActivos = p.costosProrrateados.filter(c => c.montoProrrateo > 0);

  return (
    <div className="border border-slate-100 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-start justify-between p-3 hover:bg-slate-50 text-left transition-colors"
      >
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-slate-800 truncate">
            {index + 1}. {p.producto.descripcion || `Producto ${index + 1}`}
          </p>
          {p.producto.hsCode && (
            <p className="text-xs text-slate-400 font-mono mt-0.5">{p.producto.hsCode}</p>
          )}
          <div className="flex gap-1.5 mt-1.5 flex-wrap">
            <span className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded tabular-nums">CIF: {formatUSD(p.cif)}</span>
            <span className="text-xs bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded tabular-nums">Trib: {formatUSD(p.totalTributos)}</span>
            {p.totalCostosAdicionales > 0 && (
              <span className="text-xs bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded tabular-nums">Adic: {formatUSD(p.totalCostosAdicionales)}</span>
            )}
          </div>
        </div>
        <div className="text-right shrink-0 ml-3">
          <p className="text-base font-bold text-blue-700 tabular-nums">{formatUSD(p.costoTotalFinal)}</p>
          <p className="text-xs text-slate-500 tabular-nums">Unit: {formatUSD(p.costoUnitarioFinal)}</p>
          {open ? <ChevronUp className="w-3.5 h-3.5 text-slate-400 ml-auto mt-1" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-auto mt-1" />}
        </div>
      </button>

      {open && (
        <div className="border-t border-slate-100 bg-slate-50/50 p-3 space-y-1.5 text-xs">
          {/* Tributos */}
          <p className="font-bold text-slate-500 uppercase tracking-wide text-[10px] mb-1">Tributos aduaneros</p>
          <div className="grid grid-cols-2 gap-1">
            {[
              ['CIF', p.cif],
              ['Ad Valorem', p.adValorem],
              ['FODINFA', p.fodinfa],
              ...(p.ice > 0 ? [['ICE', p.ice]] : []),
              ...(p.salvaguardia > 0 ? [['Salvaguardia', p.salvaguardia]] : []),
              ['IVA (15%)', p.iva],
              ['Total Tributos', p.totalTributos],
            ].map(([label, val]) => (
              <div key={label as string} className="flex justify-between bg-white rounded px-2 py-1 border border-slate-100">
                <span className="text-slate-500">{label}</span>
                <span className="font-semibold text-slate-700 tabular-nums">{formatUSD(val as number)}</span>
              </div>
            ))}
          </div>

          {/* Prorrateo costos adicionales */}
          {prorateosActivos.length > 0 && (
            <>
              <p className="font-bold text-slate-500 uppercase tracking-wide text-[10px] mt-2 mb-1">Costos adicionales prorrateados</p>
              <div className="space-y-0.5">
                {prorateosActivos.map(c => (
                  <div key={c.id} className="flex justify-between bg-white rounded px-2 py-1 border border-purple-100">
                    <span className="text-slate-500 truncate flex-1 mr-2" title={c.descripcion}>{c.descripcion}</span>
                    <span className="font-semibold text-purple-700 tabular-nums shrink-0">{formatUSD(c.montoProrrateo)}</span>
                  </div>
                ))}
                <div className="flex justify-between bg-purple-50 rounded px-2 py-1 border border-purple-200">
                  <span className="font-bold text-purple-700">Total prorrateo</span>
                  <span className="font-bold text-purple-700 tabular-nums">{formatUSD(p.totalCostosAdicionales)}</span>
                </div>
              </div>
            </>
          )}

          {/* Total final */}
          <div className="flex justify-between bg-blue-600 text-white rounded px-2 py-1.5 mt-2">
            <span className="font-bold">Costo total producto</span>
            <span className="font-bold tabular-nums">{formatUSD(p.costoTotalFinal)}</span>
          </div>
          <div className="flex justify-between bg-blue-50 rounded px-2 py-1 border border-blue-100">
            <span className="text-blue-700">Costo unitario ({p.producto.cantidad} und.)</span>
            <span className="font-bold text-blue-700 tabular-nums">{formatUSD(p.costoUnitarioFinal)}</span>
          </div>
        </div>
      )}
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
        <p className="text-sm text-slate-500">Completa los datos y haz clic en "Calcular" para ver el desglose completo.</p>
      </div>
    );
  }

  const r = resultado;
  const efectivaTributos = r.totalCIF > 0 ? (r.totalTributos / r.totalCIF) * 100 : 0;

  return (
    <div className="space-y-4">
      {/* Header total */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-5 text-white shadow-lg">
        <p className="text-blue-200 text-sm font-medium mb-1">Costo Total de Importación</p>
        <p className="text-4xl font-bold tabular-nums">{formatUSD(r.costoTotal)}</p>
        <p className="text-blue-200 text-xs mt-2">
          Tasa efectiva de tributos: {efectivaTributos.toFixed(1)}% sobre CIF
        </p>
      </div>

      {/* Desglose tributos */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800">Desglose General</h3>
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
            sublabel={r.productos.length === 1 ? `${r.productos[0].hsInfo?.adValorem ?? 0}%` : 'mixto'}
          />
          <TaxRow label="FODINFA" value={r.totalFODINFA} sublabel="0.5% del CIF" />
          {r.totalICE > 0 && <TaxRow label="ICE" value={r.totalICE} />}
          {r.totalSalvaguardia > 0 && <TaxRow label="Salvaguardia" value={r.totalSalvaguardia} />}
          <TaxRow label="IVA" value={r.totalIVA} sublabel="15%" />
          <TaxRow label="Total Tributos" value={r.totalTributos} highlight />

          {r.totalCostosAdicionales > 0 && (
            <>
              <SectionHeader title="Costos adicionales y logística" />
              {r.cotizacion.costosAdicionales
                .filter(c => c.monto > 0)
                .map(c => (
                  <TaxRow key={c.id} label={c.descripcion} value={c.monto} />
                ))}
              <TaxRow label="Total Costos Adicionales" value={r.totalCostosAdicionales} highlight />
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

      {/* Detalle por producto */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100">
          <h3 className="font-semibold text-slate-800">
            Detalle por Producto
            <span className="ml-2 text-xs text-slate-400 font-normal">(incluye prorrateo de costos adicionales)</span>
          </h3>
        </div>
        <div className="p-3 space-y-2">
          {r.productos.map((p, i) => (
            <ProductoDetalle key={p.producto.id} p={p} index={i} />
          ))}
        </div>
      </div>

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
