import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { EconomyData, EconomyItem } from '../types';
import { MODULES } from '../constants';
import { getMultipliers } from './economy';

export const generatePDF = (data: EconomyData) => {
  const doc = new jsPDF();
  const timestamp = new Date().toLocaleString('pt-BR');
  const cityName = data.cityName || 'RP City';

  // Background Header
  doc.setFillColor(15, 15, 15);
  doc.rect(0, 0, 210, 45, 'F');

  // Header Content
  doc.setFontSize(24);
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.text(cityName.toUpperCase(), 14, 22);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(150, 150, 150);
  const paydayText = data.paydayInterval ? ` • INTERVALO SALARIAL: ${data.paydayInterval.toUpperCase()}` : '';
  doc.text(`RELATÓRIO DE ECONOMIA PREMIUM${paydayText}`, 14, 30);
  
  let currentY = 45;

  MODULES.forEach((module, moduleIndex) => {
    const items = data.modules[module.id] || [];
    if (items.length === 0) return;

    // Group items by category
    const grouped: { [key: string]: EconomyItem[] } = {};
    items.forEach(item => {
      const cat = item.category || 'Geral';
      if (!grouped[cat]) grouped[cat] = [];
      grouped[cat].push(item);
    });

    // Module Title
    if (currentY > 240) {
      doc.addPage();
      currentY = 20;
    }

    doc.setFillColor(245, 245, 245);
    doc.rect(14, currentY - 5, 182, 10, 'F');
    doc.setFontSize(14);
    doc.setTextColor(40, 40, 40);
    doc.setFont('helvetica', 'bold');
    doc.text(module.title.toUpperCase(), 18, currentY + 2);
    currentY += 12;

    Object.keys(grouped).sort().forEach(category => {
      const categoryItems = grouped[category];

      if (currentY > 250) {
        doc.addPage();
        currentY = 20;
      }

      doc.setFontSize(9);
      doc.setTextColor(100, 100, 100);
      doc.setFont('helvetica', 'bold');
      doc.text(`> ${category.toUpperCase()}`, 14, currentY);
      currentY += 4;

      const tableData = categoryItems.map(item => [
        item.name,
        new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)
      ]);

      autoTable(doc, {
        startY: currentY,
        head: [['ITEM / CARGO', 'VALOR FINAL']],
        body: tableData,
        theme: 'striped',
        headStyles: { 
          fillColor: [30, 30, 30],
          textColor: [255, 255, 255],
          fontSize: 9,
          fontStyle: 'bold',
          halign: 'left'
        },
        columnStyles: {
          1: { halign: 'right', fontStyle: 'bold', textColor: [0, 120, 0] }
        },
        styles: {
          fontSize: 9,
          cellPadding: 3
        },
        margin: { left: 14, right: 14 },
        didDrawPage: (data: any) => {
          // Footer
          doc.setFontSize(8);
          doc.setTextColor(150, 150, 150);
          doc.text(`Gerado em ${timestamp} • Página ${data.pageNumber}`, 14, 285);
        }
      });

      currentY = (doc as any).lastAutoTable.finalY + 12;
    });
    
    currentY += 5;
  });

  doc.save(`economia_${data.cityName || 'rp_city'}.pdf`);
};
