import { useState, useCallback } from 'react';
import { Plus, Calculator as CalcIcon, ChevronDown, ChevronUp } from 'lucide-react';
import type { Cotizacion, ProductLine, CostoAdicional, ResultadoCotizacion } from '../types';
import { calcularCotizacion, generarId } from '../utils/calculations';
import { ProductForm } from './ProductForm';
import { ResultsPanel } from './ResultsPanel';

const PAISES = ['China', 'Estados Unidos', 'Colombia', 'Perú', 'Brasil', 'México', 'España', 'Alemania', 'Italia', 'Chile', 'Argentina', 'Japón', 'Corea del Sur', 'India', 'Turquía', 'Otro'];
const INCOTERMS = ['FOB', 'EXW', 'CIF', 'CFR'] as const;

function nuevoProducto(): ProductLine {
  return {
    id: generarId(),
    descripcion: '',
    hsCode: '',
    cantidad: 1,
    fob: 0,
    flete: 0,
    seguro: 0,
    usarPorcentajeSeguro: true,
    seguroPorcentaje: 0.5,
  };
}

function nuevaCotizacion(): Cotizacion {
  return {
    id: generarId(),
    nombre: '',
    fecha: new Date().toISOString(),
    origen: 'China',
    destino: 'Ecuador',
    incoterm: 'FOB',
    productos: [nuevoProducto()],
    costosAdicionales: [],
    notas: '',
  };
}

interface Props {
  onSave: (resultado: ResultadoCotizacion) => void;
  initialData?: Cotizacion;
}

export function Calculator({ onSave, initialData }: Props) {
  const [cotizacion, setCotizacion] = useState<Cotizacion>(initialData ?? nuevaCotizacion());
  const [resultado, setResultado] = useState<ResultadoCotizacion | null>(null);
  const [showAdicionales, setShowAdicionales] = useState(false);
  const [showNotas, setShowNotas] = useState(false);

  const update = (fields: Partial<Cotizacion>) => setCotizacion(c => ({ ...c, ...fields }));

  const addProducto = () => update({ productos: [...cotizacion.productos, nuevoProducto()] });

  const updateProducto = useCallback((id: string, p: ProductLine) => {
    setCotizacion(c => ({ ...c, productos: c.productos.map(x => x.id === id ? p : x) }));
  }, []);

  const removeProducto = (id: string) => {
    setCotizacion(c => ({ ...c, productos: c.productos.filter(p => p.id !== id) }));
  };

  const addCostoAdicional = () => {
    const nuevo: CostoAdicional = { id: generarId(), descripcion: '', monto: 0, tipo: 'fijo' };
    update({ costosAdicionales: [...cotizacion.costosAdicionales, nuevo] });
  };

  const updateCostoAdicional = (id: string, fields: Partial<CostoAdicional>) => {
    setCotizacion(c => ({
      ...c,
      costosAdicionales: c.costosAdicionales.map(x => x.id === id ? { ...x, ...fields } : x),
    }));
  };

  const removeCostoAdicional = (id: string) => {
    setCotizacion(c => ({ ...c, costosAdicionales: c.costosAdicionales.filter(x => x.id !== id) }));
  };

  const calcular = () => {
    const res = calcularCotizacion(cotizacion);
    setResultado(res);
    setTimeout(() => {
      document.getElementById('results-panel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleSave = () => {
    if (resultado) onSave(resultado);
  };

  const handleReset = () => {
    setCotizacion(nuevaCotizacion());
    setResultado(null);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
      {/* Formulario – 3 columnas */}
      <div className="xl:col-span-3 space-y-5">
        {/* Info general */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h2 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center">
              <CalcIcon className="w-3.5 h-3.5 text-white" />
            </span>
            Información General
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Nombre de la cotización</label>
              <input
                type="text"
                value={cotizacion.nombre}
                onChange={e => update({ nombre: e.target.value })}
                placeholder="Ej: Importación laptops Q1 2025"
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">País de origen</label>
              <select
                value={cotizacion.origen}
                onChange={e => update({ origen: e.target.value })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                {PAISES.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Incoterm</label>
              <select
                value={cotizacion.incoterm}
                onChange={e => update({ incoterm: e.target.value as typeof INCOTERMS[number] })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              >
                {INCOTERMS.map(i => (
                  <option key={i} value={i}>{i}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wide">Fecha</label>
              <input
                type="date"
                value={cotizacion.fecha.slice(0, 10)}
                onChange={e => update({ fecha: new Date(e.target.value).toISOString() })}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Productos */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-slate-800">Productos ({cotizacion.productos.length})</h2>
            <button
              onClick={addProducto}
              className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              Agregar producto
            </button>
          </div>
          {cotizacion.productos.map((p, i) => (
            <ProductForm
              key={p.id}
              producto={p}
              index={i}
              onChange={updated => updateProducto(p.id, updated)}
              onRemove={() => removeProducto(p.id)}
              canRemove={cotizacion.productos.length > 1}
            />
          ))}
        </div>

        {/* Costos adicionales */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <button
            onClick={() => setShowAdicionales(s => !s)}
            className="w-full flex items-center justify-between px-5 py-4 text-left"
          >
            <span className="font-semibold text-slate-700">
              Costos Adicionales
              {cotizacion.costosAdicionales.length > 0 && (
                <span className="ml-2 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                  {cotizacion.costosAdicionales.length}
                </span>
              )}
            </span>
            {showAdicionales ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>

          {showAdicionales && (
            <div className="px-5 pb-5 space-y-3 border-t border-slate-100 pt-4">
              <p className="text-xs text-slate-500">Agente aduanero, bodegaje, transporte interno, etc.</p>
              {cotizacion.costosAdicionales.map(c => (
                <div key={c.id} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={c.descripcion}
                    onChange={e => updateCostoAdicional(c.id, { descripcion: e.target.value })}
                    placeholder="Descripción"
                    className="col-span-4 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <select
                    value={c.tipo}
                    onChange={e => updateCostoAdicional(c.id, { tipo: e.target.value as 'fijo' | 'porcentaje_cif' })}
                    className="col-span-3 px-2 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="fijo">Monto fijo</option>
                    <option value="porcentaje_cif">% del CIF</option>
                  </select>
                  <div className="col-span-4 relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
                      {c.tipo === 'fijo' ? '$' : '%'}
                    </span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={c.monto || ''}
                      onChange={e => updateCostoAdicional(c.id, { monto: parseFloat(e.target.value) || 0 })}
                      placeholder="0.00"
                      className="w-full pl-7 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <button onClick={() => removeCostoAdicional(c.id)} className="col-span-1 text-red-400 hover:text-red-600 text-lg font-bold">×</button>
                </div>
              ))}
              <button
                onClick={addCostoAdicional}
                className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                <Plus className="w-4 h-4" />
                Agregar costo
              </button>
            </div>
          )}
        </div>

        {/* Notas */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <button
            onClick={() => setShowNotas(s => !s)}
            className="w-full flex items-center justify-between px-5 py-4 text-left"
          >
            <span className="font-semibold text-slate-700">Notas</span>
            {showNotas ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
          </button>
          {showNotas && (
            <div className="px-5 pb-5 border-t border-slate-100 pt-4">
              <textarea
                value={cotizacion.notas}
                onChange={e => update({ notas: e.target.value })}
                placeholder="Observaciones, condiciones especiales, etc."
                rows={3}
                className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>
          )}
        </div>

        {/* Botón calcular */}
        <button
          onClick={calcular}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base rounded-xl transition-colors shadow-md shadow-blue-200 flex items-center justify-center gap-2"
        >
          <CalcIcon className="w-5 h-5" />
          Calcular Costos de Importación
        </button>
      </div>

      {/* Panel de resultados – 2 columnas */}
      <div className="xl:col-span-2" id="results-panel">
        <div className="sticky top-6">
          <h2 className="font-bold text-slate-800 mb-4">Resultados</h2>
          <ResultsPanel resultado={resultado} onSave={handleSave} onReset={handleReset} />
        </div>
      </div>
    </div>
  );
}
