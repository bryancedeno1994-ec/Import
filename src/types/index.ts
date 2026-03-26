export interface HSCode {
  code: string;
  description: string;
  adValorem: number;        // % sobre CIF
  ice: number;              // % ICE (si aplica)
  fodinfa: boolean;         // si aplica FODINFA
  salvaguardia?: number;    // % salvaguardia (si aplica)
  categoria: string;
}

export interface ProductLine {
  id: string;
  descripcion: string;
  hsCode: string;
  cantidad: number;
  fob: number;              // USD
  flete: number;            // USD
  seguro: number;           // USD (o % del FOB)
  usarPorcentajeSeguro: boolean;
  seguroPorcentaje: number; // % del FOB para calcular seguro
}

export interface CostoAdicional {
  id: string;
  descripcion: string;
  monto: number;
  tipo: 'fijo' | 'porcentaje_cif';
}

export interface Cotizacion {
  id: string;
  nombre: string;
  fecha: string;
  origen: string;
  destino: string;
  incoterm: 'FOB' | 'EXW' | 'CIF' | 'CFR';
  productos: ProductLine[];
  costosAdicionales: CostoAdicional[];
  notas: string;
}

export interface ResultadoProducto {
  producto: ProductLine;
  hsInfo: HSCode | null;
  cif: number;
  adValorem: number;
  fodinfa: number;
  ice: number;
  salvaguardia: number;
  baseIVA: number;
  iva: number;
  totalTributos: number;
  totalCIF: number;
  costoUnitario: number;
}

export interface ResultadoCotizacion {
  cotizacion: Cotizacion;
  productos: ResultadoProducto[];
  totalFOB: number;
  totalFlete: number;
  totalSeguro: number;
  totalCIF: number;
  totalAdValorem: number;
  totalFODINFA: number;
  totalICE: number;
  totalSalvaguardia: number;
  totalIVA: number;
  totalTributos: number;
  totalCostosAdicionales: number;
  costoTotal: number;
}

export type Vista = 'calculadora' | 'historial' | 'dashboard';
