import { useState } from 'react';
import { LayoutDashboard, Calculator, ClipboardList, Package } from 'lucide-react';
import type { Vista, ResultadoCotizacion, Cotizacion } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Calculator as CalculatorView } from './components/Calculator';
import { QuoteHistory } from './components/QuoteHistory';
import { Dashboard } from './components/Dashboard';

export default function App() {
  const [vista, setVista] = useState<Vista>('dashboard');
  const [historial, setHistorial] = useLocalStorage<ResultadoCotizacion[]>('import-historial', []);
  const [editando, setEditando] = useState<Cotizacion | undefined>(undefined);

  const handleSave = (resultado: ResultadoCotizacion) => {
    setHistorial(prev => {
      const idx = prev.findIndex(r => r.cotizacion.id === resultado.cotizacion.id);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = resultado;
        return updated;
      }
      return [resultado, ...prev];
    });
    setVista('historial');
    setEditando(undefined);
  };

  const handleDelete = (id: string) => {
    setHistorial(prev => prev.filter(r => r.cotizacion.id !== id));
  };

  const handleView = (resultado: ResultadoCotizacion) => {
    setEditando(resultado.cotizacion);
    setVista('calculadora');
  };

  const handleNew = () => {
    setEditando(undefined);
    setVista('calculadora');
  };

  const navItems: { vista: Vista; label: string; icon: React.ReactNode }[] = [
    { vista: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { vista: 'calculadora', label: 'Calculadora', icon: <Calculator className="w-4 h-4" /> },
    { vista: 'historial', label: `Historial (${historial.length})`, icon: <ClipboardList className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Topbar */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
                <Package className="w-4.5 h-4.5 text-white w-5 h-5" />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-bold text-slate-800 leading-none">ImportCosto</p>
                <p className="text-xs text-slate-500 leading-none mt-0.5">Ecuador · SENAE</p>
              </div>
            </div>

            {/* Nav */}
            <nav className="flex items-center gap-1">
              {navItems.map(item => (
                <button
                  key={item.vista}
                  onClick={() => { setVista(item.vista); if (item.vista !== 'calculadora') setEditando(undefined); }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    vista === item.vista
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {item.icon}
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              ))}
            </nav>

            {/* Nueva cotización */}
            <button
              onClick={handleNew}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors border border-blue-200"
            >
              <Calculator className="w-4 h-4" />
              <span className="hidden sm:inline">Nueva cotización</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {vista === 'dashboard' && (
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
              <p className="text-slate-500 text-sm mt-1">Resumen de tus importaciones hacia Ecuador</p>
            </div>
            <Dashboard historial={historial} onNew={handleNew} />
          </div>
        )}

        {vista === 'calculadora' && (
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900">
                {editando ? 'Editar Cotización' : 'Nueva Cotización'}
              </h1>
              <p className="text-slate-500 text-sm mt-1">
                Calcula el costo total de importación incluyendo todos los tributos del SENAE
              </p>
            </div>
            <CalculatorView
              key={editando?.id ?? 'new'}
              onSave={handleSave}
              initialData={editando}
            />
          </div>
        )}

        {vista === 'historial' && (
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-slate-900">Historial de Cotizaciones</h1>
              <p className="text-slate-500 text-sm mt-1">Todas tus cotizaciones guardadas localmente</p>
            </div>
            <QuoteHistory
              historial={historial}
              onDelete={handleDelete}
              onView={handleView}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-400">
            ImportCosto Ecuador · Cálculos basados en normativa SENAE vigente
          </p>
          <p className="text-xs text-slate-400">
            IVA 15% · FODINFA 0.5% · Tarifas arancelarias referenciales
          </p>
        </div>
      </footer>
    </div>
  );
}
