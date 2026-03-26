import type { CostoAdicional } from '../types';
import { generarId } from '../utils/calculations';

// Lista predefinida de costos adicionales de importación para Ecuador
export const COSTOS_PREDEFINIDOS_LABELS: string[] = [
  'FLETE MARITIMO',
  'LOGISTICA LOCAL EN PUERTO Y GESTION',
  'PAGO DE LIQUIDACION ADUANERA',
  'PAGO DE LOGISTICA EN ORIGEN POR CONCEPTO DE SER EL MISMO PROVEEDOR',
  'PAGO DE TABLETS Y DISPOSITIVOS POS',
  'PAGO DE LIQUIDACION ADUANERA ADICIONAL POR MOLDES DE SILICON',
  'PAGO POR DEMORAJE',
  'PAGO VALORES DE BODEGAJE',
  'PAGO DE AGENTE DE ADUANAS',
  'PAGO TRANSPORTE NACIONAL INTERNO',
  'PAGO RENOVACION DE CAS VENCIDA',
  'PAGO DEVOLUCION DE CONTENEDORES',
  'PAGO POR COMISION DE GESTION DE IMPORTACION',
];

export function crearCostosPredefinidos(): CostoAdicional[] {
  return COSTOS_PREDEFINIDOS_LABELS.map(descripcion => ({
    id: generarId(),
    descripcion,
    monto: 0,
    esPersonalizado: false,
  }));
}
