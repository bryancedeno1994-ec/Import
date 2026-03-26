import { TrendingUp, Package, DollarSign, Globe, AlertCircle } from 'lucide-react';
import type { ResultadoCotizacion } from '../types';
import { formatUSD } from '../utils/calculations';

interface Props {
  historial: ResultadoCotizacion[];
  onNew: () => void;
}

function StatCard({ icon, label, value, sub, color }: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  color: string;
}) {
  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm p-5`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">{label}</p>
          <p className={`text-2xl font-bold mt-1 tabular-nums ${color}`}>{value}</p>
          {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
        </div>
        <div className={`p-2.5 rounded-xl bg-slate-50`}>{icon}</div>
      </div>
    </div>
  );
}

function TaxBreakdownBar({ resultado }: { resultado: ResultadoCotizacion }) {
  const total = resultado.costoTotal;
  const cif = (resultado.totalCIF / total) * 100;
  const av = (resultado.totalAdValorem / total) * 100;
  const fodinfa = (resultado.totalFODINFA / total) * 100;
  const ice = (resultado.totalICE / total) * 100;
  const iva = (resultado.totalIVA / total) * 100;
  const adicionales = (resultado.totalCostosAdicionales / total) * 100;

  return (
    <div className="space-y-1.5">
      <div className="flex h-5 rounded-full overflow-hidden gap-0.5">
        <div className="bg-slate-300" style={{ width: `${cif}%` }} title={`CIF: ${formatUSD(resultado.totalCIF)}`} />
        <div className="bg-amber-400" style={{ width: `${av}%` }} title={`Ad Valorem: ${formatUSD(resultado.totalAdValorem)}`} />
        <div className="bg-teal-400" style={{ width: `${fodinfa}%` }} title={`FODINFA: ${formatUSD(resultado.totalFODINFA)}`} />
        {ice > 0 && <div className="bg-red-400" style={{ width: `${ice}%` }} title={`ICE: ${formatUSD(resultado.totalICE)}`} />}
        <div className="bg-purple-400" style={{ width: `${iva}%` }} title={`IVA: ${formatUSD(resultado.totalIVA)}`} />
        {adicionales > 0 && <div className="bg-blue-300" style={{ width: `${adicionales}%` }} title={`Adicionales`} />}
      </div>
      <div className="flex flex-wrap gap-2 text-xs text-slate-500">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-slate-300 inline-block" />CIF {cif.toFixed(0)}%</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />Ad Val. {av.toFixed(0)}%</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-teal-400 inline-block" />FODINFA {fodinfa.toFixed(0)}%</span>
        {ice > 0 && <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400 inline-block" />ICE {ice.toFixed(0)}%</span>}
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-400 inline-block" />IVA {iva.toFixed(0)}%</span>
      </div>
    </div>
  );
}

export function Dashboard({ historial, onNew }: Props) {
  const totalInvertido = historial.reduce((s, r) => s + r.costoTotal, 0);
  const totalTributos = historial.reduce((s, r) => s + r.totalTributos, 0);
  const totalCIF = historial.reduce((s, r) => s + r.totalCIF, 0);
  const paises = [...new Set(historial.map(r => r.cotizacion.origen))];
  const tasaEfectiva = totalCIF > 0 ? (totalTributos / totalCIF) * 100 : 0;

  // Top categorías
  const categoriaMap: Record<string, number> = {};
  historial.forEach(r => {
    r.productos.forEach(p => {
      if (p.hsInfo) {
        categoriaMap[p.hsInfo.categoria] = (categoriaMap[p.hsInfo.categoria] || 0) + p.totalCIF;
      }
    });
  });
  const topCategorias = Object.entries(categoriaMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  if (historial.length === 0) {
    return (
      <div className="space-y-6">
        {/* Info Ecuador */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
          <h2 className="text-xl font-bold mb-2">Plataforma de Costeo de Importaciones</h2>
          <p className="text-blue-100 text-sm mb-4">
            Calcula con precisión todos los tributos aduaneros del Ecuador: Ad Valorem, FODINFA, ICE, IVA y más.
          </p>
          <button
            onClick={onNew}
            className="bg-white text-blue-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm"
          >
            Crear primera cotización
          </button>
        </div>

        {/* Guía impuestos */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-blue-500" />
            Tributos al Comercio Exterior – Ecuador
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: 'Ad Valorem', desc: 'Arancel sobre el valor CIF. Varía según la partida arancelaria (0% – 45%)', color: 'bg-amber-50 border-amber-200 text-amber-800' },
              { name: 'FODINFA', desc: 'Fondo de Desarrollo para la Infancia. 0.5% sobre el valor CIF', color: 'bg-teal-50 border-teal-200 text-teal-800' },
              { name: 'ICE', desc: 'Impuesto a Consumos Especiales. Aplica a alcohol, tabaco, vehículos de lujo, etc.', color: 'bg-red-50 border-red-200 text-red-800' },
              { name: 'IVA', desc: 'Impuesto al Valor Agregado. 15% sobre CIF + Ad Valorem + FODINFA + ICE', color: 'bg-purple-50 border-purple-200 text-purple-800' },
              { name: 'Salvaguardia', desc: 'Medida temporal de protección. Se aplica a productos específicos según resolución del COMEX', color: 'bg-orange-50 border-orange-200 text-orange-800' },
              { name: 'Base CIF', desc: 'Cost, Insurance & Freight. FOB + Flete + Seguro. Base para el cálculo de todos los tributos', color: 'bg-slate-50 border-slate-200 text-slate-700' },
            ].map(t => (
              <div key={t.name} className={`border rounded-xl p-3 ${t.color}`}>
                <p className="font-bold text-sm">{t.name}</p>
                <p className="text-xs mt-0.5 opacity-80">{t.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-400 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Los valores son referenciales. Verifique las tasas vigentes en SENAE.gob.ec
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<DollarSign className="w-5 h-5 text-blue-500" />}
          label="Total importado"
          value={formatUSD(totalInvertido)}
          sub={`${historial.length} cotizaciones`}
          color="text-blue-700"
        />
        <StatCard
          icon={<TrendingUp className="w-5 h-5 text-red-500" />}
          label="Total tributos"
          value={formatUSD(totalTributos)}
          sub={`${tasaEfectiva.toFixed(1)}% tasa efectiva`}
          color="text-red-600"
        />
        <StatCard
          icon={<Package className="w-5 h-5 text-green-500" />}
          label="Productos"
          value={String(historial.reduce((s, r) => s + r.cotizacion.productos.length, 0))}
          sub="en todas las cotizaciones"
          color="text-green-700"
        />
        <StatCard
          icon={<Globe className="w-5 h-5 text-purple-500" />}
          label="Países de origen"
          value={String(paises.length)}
          sub={paises.slice(0, 2).join(', ')}
          color="text-purple-700"
        />
      </div>

      {/* Últimas cotizaciones */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Últimas Cotizaciones</h3>
          <button onClick={onNew} className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            + Nueva
          </button>
        </div>
        <div className="divide-y divide-slate-100">
          {historial.slice(0, 5).map(r => (
            <div key={r.cotizacion.id} className="px-5 py-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{r.cotizacion.nombre || 'Sin nombre'}</p>
                  <p className="text-xs text-slate-500">{r.cotizacion.origen} · {new Date(r.cotizacion.fecha).toLocaleDateString('es-EC')}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-blue-700 tabular-nums">{formatUSD(r.costoTotal)}</p>
                  <p className="text-xs text-slate-500">Tributos: {formatUSD(r.totalTributos)}</p>
                </div>
              </div>
              <TaxBreakdownBar resultado={r} />
            </div>
          ))}
        </div>
      </div>

      {/* Top categorías */}
      {topCategorias.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h3 className="font-bold text-slate-800 mb-4">Top Categorías Importadas</h3>
          <div className="space-y-3">
            {topCategorias.map(([cat, val], i) => {
              const max = topCategorias[0][1];
              const pct = (val / max) * 100;
              return (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-700 font-medium">{cat}</span>
                    <span className="text-slate-600 tabular-nums font-semibold">{formatUSD(val)}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${pct}%`,
                        background: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'][i % 5],
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Aviso legal */}
      <div className="flex items-start gap-2 p-4 bg-amber-50 border border-amber-200 rounded-xl">
        <AlertCircle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
        <p className="text-xs text-amber-700">
          <strong>Aviso:</strong> Los cálculos son referenciales con fines informativos. Las tasas arancelarias pueden cambiar.
          Verifique siempre en <strong>SENAE.gob.ec</strong> y consulte con un agente aduanero calificado.
        </p>
      </div>
    </div>
  );
}
