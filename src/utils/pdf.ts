import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { ResultadoCotizacion } from '../types';
import { formatUSD } from './calculations';

export function exportarPDF(resultado: ResultadoCotizacion) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const { cotizacion: cot } = resultado;
  const pageW = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(37, 99, 235);
  doc.rect(0, 0, pageW, 30, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Cotización de Importación', 14, 13);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('SENAE – Ecuador', 14, 20);
  doc.text(`Fecha: ${new Date(cot.fecha).toLocaleDateString('es-EC')}`, pageW - 60, 13);
  doc.text(`ID: ${cot.id.slice(-8).toUpperCase()}`, pageW - 60, 20);

  // Datos generales
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Datos Generales', 14, 40);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);

  const info = [
    [`Nombre: ${cot.nombre}`, `Origen: ${cot.origen}`],
    [`Destino: ${cot.destino}`, `Incoterm: ${cot.incoterm}`],
  ];
  info.forEach((row, i) => {
    doc.text(row[0], 14, 47 + i * 6);
    doc.text(row[1], pageW / 2, 47 + i * 6);
  });

  // Productos
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Productos', 14, 64);

  autoTable(doc, {
    startY: 68,
    head: [['Descripción', 'HS Code', 'Cant.', 'FOB', 'CIF', 'Tributos', 'Total']],
    body: resultado.productos.map(p => [
      p.producto.descripcion || '-',
      p.producto.hsCode || '-',
      p.producto.cantidad.toString(),
      formatUSD(p.producto.fob),
      formatUSD(p.cif),
      formatUSD(p.totalTributos),
      formatUSD(p.totalCIF),
    ]),
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [37, 99, 235], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { cellWidth: 45 },
      1: { cellWidth: 22, font: 'courier' },
      2: { cellWidth: 12, halign: 'center' },
      3: { cellWidth: 22, halign: 'right' },
      4: { cellWidth: 22, halign: 'right' },
      5: { cellWidth: 22, halign: 'right' },
      6: { cellWidth: 22, halign: 'right' },
    },
    margin: { left: 14, right: 14 },
  });

  const afterProducts = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 8;

  // Resumen
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Resumen de Tributos', 14, afterProducts);

  const summaryData = [
    ['Valor FOB Total', formatUSD(resultado.totalFOB)],
    ['Flete Total', formatUSD(resultado.totalFlete)],
    ['Seguro Total', formatUSD(resultado.totalSeguro)],
    ['VALOR CIF TOTAL', formatUSD(resultado.totalCIF)],
    ['Ad Valorem', formatUSD(resultado.totalAdValorem)],
    ['FODINFA (0.5%)', formatUSD(resultado.totalFODINFA)],
    ...(resultado.totalICE > 0 ? [['ICE', formatUSD(resultado.totalICE)]] : []),
    ...(resultado.totalSalvaguardia > 0 ? [['Salvaguardia', formatUSD(resultado.totalSalvaguardia)]] : []),
    ['IVA (15%)', formatUSD(resultado.totalIVA)],
    ['TOTAL TRIBUTOS', formatUSD(resultado.totalTributos)],
    ...(resultado.totalCostosAdicionales > 0 ? [['Costos Adicionales', formatUSD(resultado.totalCostosAdicionales)]] : []),
    ['COSTO TOTAL DE IMPORTACIÓN', formatUSD(resultado.costoTotal)],
  ];

  autoTable(doc, {
    startY: afterProducts + 4,
    body: summaryData,
    styles: { fontSize: 9 },
    columnStyles: {
      0: { cellWidth: 90, fontStyle: 'normal' },
      1: { cellWidth: 40, halign: 'right' },
    },
    didParseCell: (data) => {
      const boldRows = ['VALOR CIF TOTAL', 'TOTAL TRIBUTOS', 'COSTO TOTAL DE IMPORTACIÓN'];
      if (data.column.index === 0 && boldRows.includes(String(data.cell.raw))) {
        data.cell.styles.fontStyle = 'bold';
        data.cell.styles.fillColor = [239, 246, 255];
      }
      if (String(data.cell.raw) === 'COSTO TOTAL DE IMPORTACIÓN') {
        data.cell.styles.fillColor = [37, 99, 235];
        data.cell.styles.textColor = 255;
        data.row.cells[1].styles.fillColor = [37, 99, 235];
        data.row.cells[1].styles.textColor = 255;
        data.row.cells[1].styles.fontStyle = 'bold';
      }
    },
    margin: { left: 14, right: 14 },
  });

  // Notas
  if (cot.notas) {
    const finalY = (doc as jsPDF & { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 8;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('Notas:', 14, finalY);
    doc.setFont('helvetica', 'normal');
    doc.text(doc.splitTextToSize(cot.notas, pageW - 28), 14, finalY + 5);
  }

  // Footer
  const footerY = doc.internal.pageSize.getHeight() - 10;
  doc.setFontSize(7);
  doc.setTextColor(148, 163, 184);
  doc.text('Documento generado por la Plataforma de Costeo de Importaciones – Ecuador', 14, footerY);
  doc.text('Los valores son referenciales. Verificar tasas vigentes en SENAE.gob.ec', 14, footerY + 4);

  const filename = `cotizacion-${cot.nombre.replace(/\s+/g, '-').toLowerCase()}-${cot.id.slice(-6)}.pdf`;
  doc.save(filename);
}
