import type { ProductLine, Cotizacion, ResultadoProducto, ResultadoCotizacion, CostoProrrateado } from '../types';
import { getHSCode } from '../data/hsCodes';

const IVA_RATE = 0.15;
const FODINFA_RATE = 0.005;

export function calcularCIF(producto: ProductLine): { cif: number; fob: number; flete: number; seguro: number } {
  const fob = producto.fob;
  const flete = producto.flete;
  const seguro = producto.usarPorcentajeSeguro
    ? fob * (producto.seguroPorcentaje / 100)
    : producto.seguro;
  const cif = fob + flete + seguro;
  return { cif, fob, flete, seguro };
}

export function calcularProducto(producto: ProductLine): Omit<ResultadoProducto, 'costosProrrateados' | 'totalCostosAdicionales' | 'costoTotalFinal' | 'costoUnitarioFinal'> {
  const hsInfo = getHSCode(producto.hsCode);
  const { cif, flete, seguro } = calcularCIF(producto);

  const tasaAdValorem = hsInfo ? hsInfo.adValorem / 100 : 0;
  const adValorem = cif * tasaAdValorem;

  const fodinfa = (hsInfo && hsInfo.fodinfa) ? cif * FODINFA_RATE : 0;

  const baseICE = cif + adValorem + fodinfa;
  const tasaICE = hsInfo ? hsInfo.ice / 100 : 0;
  const ice = baseICE * tasaICE;

  const tasaSalvaguardia = (hsInfo && hsInfo.salvaguardia) ? hsInfo.salvaguardia / 100 : 0;
  const salvaguardia = cif * tasaSalvaguardia;

  const baseIVA = cif + adValorem + fodinfa + ice + salvaguardia;
  const iva = baseIVA * IVA_RATE;

  const totalTributos = adValorem + fodinfa + ice + salvaguardia + iva;
  const totalCIF = cif + totalTributos;
  const costoUnitario = producto.cantidad > 0 ? totalCIF / producto.cantidad : totalCIF;

  return {
    producto: { ...producto, flete, seguro },
    hsInfo,
    cif,
    adValorem,
    fodinfa,
    ice,
    salvaguardia,
    baseIVA,
    iva,
    totalTributos,
    totalCIF,
    costoUnitario,
  };
}

export function calcularCotizacion(cotizacion: Cotizacion): ResultadoCotizacion {
  const productosBase = cotizacion.productos.map(calcularProducto);

  const totalFOB = productosBase.reduce((s, p) => s + p.producto.fob, 0);
  const totalFlete = productosBase.reduce((s, p) => s + p.producto.flete, 0);
  const totalSeguro = productosBase.reduce((s, p) => s + p.producto.seguro, 0);
  const totalCIF = productosBase.reduce((s, p) => s + p.cif, 0);
  const totalAdValorem = productosBase.reduce((s, p) => s + p.adValorem, 0);
  const totalFODINFA = productosBase.reduce((s, p) => s + p.fodinfa, 0);
  const totalICE = productosBase.reduce((s, p) => s + p.ice, 0);
  const totalSalvaguardia = productosBase.reduce((s, p) => s + p.salvaguardia, 0);
  const totalIVA = productosBase.reduce((s, p) => s + p.iva, 0);
  const totalTributos = totalAdValorem + totalFODINFA + totalICE + totalSalvaguardia + totalIVA;

  // Costos adicionales — solo los que tienen monto > 0
  const costosActivos = cotizacion.costosAdicionales.filter(c => c.monto > 0);
  const totalCostosAdicionales = costosActivos.reduce((s, c) => s + c.monto, 0);

  // Prorrateo por FOB proporcional de cada producto
  const productos: ResultadoProducto[] = productosBase.map(pb => {
    const participacionFOB = totalFOB > 0 ? pb.producto.fob / totalFOB : (1 / productosBase.length);

    const costosProrrateados: CostoProrrateado[] = costosActivos.map(c => ({
      id: c.id,
      descripcion: c.descripcion,
      montoTotal: c.monto,
      montoProrrateo: c.monto * participacionFOB,
    }));

    const totalCostosProducto = costosProrrateados.reduce((s, c) => s + c.montoProrrateo, 0);
    const costoTotalFinal = pb.totalCIF + totalCostosProducto;
    const costoUnitarioFinal = pb.producto.cantidad > 0 ? costoTotalFinal / pb.producto.cantidad : costoTotalFinal;

    return {
      ...pb,
      costosProrrateados,
      totalCostosAdicionales: totalCostosProducto,
      costoTotalFinal,
      costoUnitarioFinal,
    };
  });

  const costoTotal = totalCIF + totalTributos + totalCostosAdicionales;

  return {
    cotizacion,
    productos,
    totalFOB,
    totalFlete,
    totalSeguro,
    totalCIF,
    totalAdValorem,
    totalFODINFA,
    totalICE,
    totalSalvaguardia,
    totalIVA,
    totalTributos,
    totalCostosAdicionales,
    costoTotal,
  };
}

export function formatUSD(value: number): string {
  return new Intl.NumberFormat('es-EC', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPct(value: number): string {
  return `${value.toFixed(2)}%`;
}

export function generarId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
