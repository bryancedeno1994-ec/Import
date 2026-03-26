import type { ProductLine, Cotizacion, ResultadoProducto, ResultadoCotizacion, CostoAdicional } from '../types';
import { getHSCode } from '../data/hsCodes';

const IVA_RATE = 0.15;       // 15% IVA Ecuador
const FODINFA_RATE = 0.005;  // 0.5% FODINFA

export function calcularCIF(producto: ProductLine): { cif: number; fob: number; flete: number; seguro: number } {
  const fob = producto.fob;
  const flete = producto.flete;
  const seguro = producto.usarPorcentajeSeguro
    ? fob * (producto.seguroPorcentaje / 100)
    : producto.seguro;

  const cif = fob + flete + seguro;
  return { cif, fob, flete, seguro };
}

export function calcularProducto(producto: ProductLine): ResultadoProducto {
  const hsInfo = getHSCode(producto.hsCode);
  const { cif, flete, seguro } = calcularCIF(producto);

  // Ad Valorem
  const tasaAdValorem = hsInfo ? hsInfo.adValorem / 100 : 0;
  const adValorem = cif * tasaAdValorem;

  // FODINFA (0.5% del CIF si aplica)
  const fodinfa = (hsInfo && hsInfo.fodinfa) ? cif * FODINFA_RATE : 0;

  // ICE (sobre CIF + Ad Valorem + FODINFA)
  const baseICE = cif + adValorem + fodinfa;
  const tasaICE = hsInfo ? hsInfo.ice / 100 : 0;
  const ice = baseICE * tasaICE;

  // Salvaguardia
  const tasaSalvaguardia = (hsInfo && hsInfo.salvaguardia) ? hsInfo.salvaguardia / 100 : 0;
  const salvaguardia = cif * tasaSalvaguardia;

  // IVA (sobre CIF + Ad Valorem + FODINFA + ICE + Salvaguardia)
  const baseIVA = cif + adValorem + fodinfa + ice + salvaguardia;
  const iva = baseIVA * IVA_RATE;

  // Totales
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
  const productos = cotizacion.productos.map(calcularProducto);

  const totalFOB = productos.reduce((s, p) => s + p.producto.fob, 0);
  const totalFlete = productos.reduce((s, p) => s + p.producto.flete, 0);
  const totalSeguro = productos.reduce((s, p) => s + p.producto.seguro, 0);
  const totalCIF = productos.reduce((s, p) => s + p.cif, 0);
  const totalAdValorem = productos.reduce((s, p) => s + p.adValorem, 0);
  const totalFODINFA = productos.reduce((s, p) => s + p.fodinfa, 0);
  const totalICE = productos.reduce((s, p) => s + p.ice, 0);
  const totalSalvaguardia = productos.reduce((s, p) => s + p.salvaguardia, 0);
  const totalIVA = productos.reduce((s, p) => s + p.iva, 0);
  const totalTributos = totalAdValorem + totalFODINFA + totalICE + totalSalvaguardia + totalIVA;

  // Costos adicionales
  const totalCostosAdicionales = cotizacion.costosAdicionales.reduce((s, c: CostoAdicional) => {
    if (c.tipo === 'fijo') return s + c.monto;
    return s + (totalCIF * c.monto / 100);
  }, 0);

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
