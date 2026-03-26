import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { ResultadoCotizacion } from '../types';
import { formatUSD } from './calculations';

type DocWithAutoTable = jsPDF & { lastAutoTable: { finalY: number } };

export function exportarPDF(resultado: ResultadoCotizacion) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' }) as DocWithAutoTable;
  const { cotizacion: cot } = resultado;
  const pageW = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, pageW, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(15);
  doc.setFont('helvetica', 'bold');
  doc.text('COTIZACIÓN DE IMPORTACIÓN – ECUADOR', 14, 12);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('SENAE · Cálculo referencial de tributos al comercio exterior', 14, 19);
  doc.text(`Fecha: ${new Date(cot.fecha).toLocaleDateString('es-EC')}   ID: ${cot.id.slice(-8).toUpperCase()}`, pageW - 80, 12);
  doc.text(`Origen: ${cot.origen}   Incoterm: ${cot.incoterm}   Destino: ${cot.destino}`, pageW - 80, 18);

  // Datos generales
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text(cot.nombre || 'Sin nombre', 14, 35);

  // ─── TABLA 1: Productos + Tributos ───────────────────────────────────────
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.text('DESGLOSE DE TRIBUTOS POR PRODUCTO', 14, 41);

  autoTable(doc, {
    startY: 44,
    head: [['#', 'Descripción', 'HS Code', 'Cant.', 'FOB', 'CIF', 'Ad Valorem', 'FODINFA', 'ICE', 'IVA 15%', 'Total Tributos', 'Total CIF+Trib.']],
    body: resultado.productos.map((p, i) => [
      String(i + 1),
      p.producto.descripcion || '-',
      p.producto.hsCode || '-',
      String(p.producto.cantidad),
      formatUSD(p.producto.fob),
      formatUSD(p.cif),
      formatUSD(p.adValorem),
      formatUSD(p.fodinfa),
      p.ice > 0 ? formatUSD(p.ice) : '-',
      formatUSD(p.iva),
      formatUSD(p.totalTributos),
      formatUSD(p.totalCIF),
    ]),
    foot: [[
      '', 'TOTALES', '', '',
      formatUSD(resultado.totalFOB),
      formatUSD(resultado.totalCIF),
      formatUSD(resultado.totalAdValorem),
      formatUSD(resultado.totalFODINFA),
      resultado.totalICE > 0 ? formatUSD(resultado.totalICE) : '-',
      formatUSD(resultado.totalIVA),
      formatUSD(resultado.totalTributos),
      formatUSD(resultado.totalCIF + resultado.totalTributos),
    ]],
    styles: { fontSize: 7, cellPadding: 1.5 },
    headStyles: { fillColor: [37, 99, 235], textColor: 255, fontStyle: 'bold', fontSize: 7 },
    footStyles: { fillColor: [241, 245, 249], textColor: [30, 41, 59], fontStyle: 'bold', fontSize: 7 },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { cellWidth: 6 },
      1: { cellWidth: 40 },
      2: { cellWidth: 18, font: 'courier' },
      3: { cellWidth: 10, halign: 'center' },
      4: { cellWidth: 18, halign: 'right' },
      5: { cellWidth: 18, halign: 'right' },
      6: { cellWidth: 20, halign: 'right' },
      7: { cellWidth: 16, halign: 'right' },
      8: { cellWidth: 16, halign: 'right' },
      9: { cellWidth: 18, halign: 'right' },
      10: { cellWidth: 22, halign: 'right' },
      11: { cellWidth: 22, halign: 'right' },
    },
    margin: { left: 14, right: 14 },
  });

  // ─── TABLA 2: Costos Adicionales y Prorrateo ─────────────────────────────
  const costosActivos = cot.costosAdicionales.filter(c => c.monto > 0);

  if (costosActivos.length > 0) {
    const afterTributos = doc.lastAutoTable.finalY + 7;
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(30, 41, 59);
    doc.text('COSTOS ADICIONALES Y LOGÍSTICA – PRORRATEO POR PARTICIPACIÓN FOB', 14, afterTributos);

    // Cabecera dinámica: concepto, total, y columna por producto
    const productHeaders = resultado.productos.map((p, i) =>
      p.producto.descripcion ? `${i + 1}. ${p.producto.descripcion.substring(0, 15)}` : `Prod. ${i + 1}`
    );

    autoTable(doc, {
      startY: afterTributos + 3,
      head: [['Concepto', 'Total USD', ...productHeaders]],
      body: [
        ...costosActivos.map(costo => {
          const prorrateos = resultado.productos.map(p => {
            const item = p.costosProrrateados.find(x => x.id === costo.id);
            return item ? formatUSD(item.montoProrrateo) : formatUSD(0);
          });
          return [costo.descripcion, formatUSD(costo.monto), ...prorrateos];
        }),
        // Fila total
        [
          'TOTAL COSTOS ADICIONALES',
          formatUSD(resultado.totalCostosAdicionales),
          ...resultado.productos.map(p => formatUSD(p.totalCostosAdicionales)),
        ],
      ],
      styles: { fontSize: 7, cellPadding: 1.5 },
      headStyles: { fillColor: [88, 28, 135], textColor: 255, fontStyle: 'bold', fontSize: 7 },
      alternateRowStyles: { fillColor: [250, 245, 255] },
      didParseCell: (data) => {
        if (data.row.index === costosActivos.length) {
          data.cell.styles.fontStyle = 'bold';
          data.cell.styles.fillColor = [88, 28, 135];
          data.cell.styles.textColor = 255;
        }
      },
      columnStyles: {
        0: { cellWidth: 65 },
        1: { cellWidth: 22, halign: 'right' },
      },
      margin: { left: 14, right: 14 },
    });

    // ─── TABLA 3: Costo Total Final por Producto ──────────────────────────
    const afterProrrateo = doc.lastAutoTable.finalY + 7;
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('COSTO TOTAL FINAL POR PRODUCTO (Tributos + Costos Adicionales Prorrateados)', 14, afterProrrateo);

    autoTable(doc, {
      startY: afterProrrateo + 3,
      head: [['#', 'Descripción', 'Total Tributos', 'Costos Adic.', 'Costo Total', 'Cant.', 'Costo Unitario']],
      body: resultado.productos.map((p, i) => [
        String(i + 1),
        p.producto.descripcion || '-',
        formatUSD(p.totalTributos),
        formatUSD(p.totalCostosAdicionales),
        formatUSD(p.costoTotalFinal),
        String(p.producto.cantidad),
        formatUSD(p.costoUnitarioFinal),
      ]),
      foot: [[
        '', 'GRAN TOTAL',
        formatUSD(resultado.totalTributos),
        formatUSD(resultado.totalCostosAdicionales),
        formatUSD(resultado.costoTotal),
        '', '',
      ]],
      styles: { fontSize: 7, cellPadding: 1.5 },
      headStyles: { fillColor: [5, 150, 105], textColor: 255, fontStyle: 'bold', fontSize: 7 },
      footStyles: { fillColor: [6, 78, 59], textColor: 255, fontStyle: 'bold', fontSize: 8 },
      alternateRowStyles: { fillColor: [240, 253, 244] },
      columnStyles: {
        0: { cellWidth: 8 },
        1: { cellWidth: 55 },
        2: { cellWidth: 28, halign: 'right' },
        3: { cellWidth: 25, halign: 'right' },
        4: { cellWidth: 28, halign: 'right' },
        5: { cellWidth: 12, halign: 'center' },
        6: { cellWidth: 28, halign: 'right' },
      },
      margin: { left: 14, right: 14 },
    });
  }

  // Footer
  const footerY = doc.internal.pageSize.getHeight() - 8;
  doc.setFontSize(6);
  doc.setTextColor(148, 163, 184);
  doc.text('Documento generado por la Plataforma de Costeo de Importaciones – Ecuador · Valores referenciales · Verificar en SENAE.gob.ec', 14, footerY);

  // Notas
  if (cot.notas) {
    doc.setFontSize(7);
    doc.setTextColor(100, 116, 139);
    doc.text(`Notas: ${cot.notas}`, 14, footerY - 5);
  }

  const filename = `cotizacion-${(cot.nombre || 'importacion').replace(/\s+/g, '-').toLowerCase()}-${cot.id.slice(-6)}.pdf`;
  doc.save(filename);
}
