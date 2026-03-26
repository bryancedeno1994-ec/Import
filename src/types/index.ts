export interface HSCode {
  code: string;
  description: string;
  adValorem: number;
  ice: number;
  fodinfa: boolean;
  salvaguardia?: number;
  categoria: string;
}

export interface ProductLine {
  id: string;
  descripcion: string;
  hsCode: string;
  cantidad: number;
  fob: number;
  flete: number;
  seguro: number;
  usarPorcentajeSeguro: boolean;
  seguroPorcentaje: number;
}

export interface CostoAdicional {
  id: string;
  descripcion: string;
  monto: number;
  esPersonalizado: boolean; // false = predefinido, true = agregado por el usuario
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

export interface CostoProrrateado {
  id: string;
  descripcion: string;
  montoTotal: number;
  montoProrrateo: number; // porción correspondiente a este producto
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
  totalCIF: number;           // cif + tributos (sin costos adicionales)
  costoUnitario: number;      // totalCIF / cantidad
  costosProrrateados: CostoProrrateado[];
  totalCostosAdicionales: number;   // suma del prorrateo de costos adicionales
  costoTotalFinal: number;           // totalCIF + totalCostosAdicionales
  costoUnitarioFinal: number;        // costoTotalFinal / cantidad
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
