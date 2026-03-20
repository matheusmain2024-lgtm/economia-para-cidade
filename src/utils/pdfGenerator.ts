import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { EconomyData, EconomyItem } from '../types';
import { MODULES } from '../constants';
import { getMultipliers } from './economy';

const hexToRgb = (hex: string): [number, number, number] => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
};

export const generatePDF = (data: EconomyData) => {
  const doc = new jsPDF();
  const timestamp = new Date().toLocaleString('pt-BR');
  const cityName = data.cityName || 'RP City';
  const settings = data.pdfSettings || {
    primaryColor: '#2563eb',
    showHeader: true,
    showTimestamp: true,
    compactMode: false,
    fontFamily: 'helvetica',
    titleAlignment: 'center',
    theme: 'modern',
    showBorders: true
  };

  const primaryRgb = hexToRgb(settings.primaryColor);

  // Background Header
  if (settings.showHeader) {
    if (settings.theme === 'brutalist') {
      doc.setFillColor(0, 0, 0);
      doc.rect(0, 0, 210, 45, 'F');
      doc.setDrawColor(...primaryRgb);
      doc.setLineWidth(2);
      doc.line(0, 45, 210, 45);
    } else if (settings.theme === 'minimal') {
      doc.setFillColor(255, 255, 255);
      doc.rect(0, 0, 210, 45, 'F');
      doc.setDrawColor(230, 230, 230);
      doc.line(14, 40, 196, 40);
    } else if (settings.theme === 'classic') {
      doc.setFillColor(245, 245, 240);
      doc.rect(0, 0, 210, 45, 'F');
      doc.setDrawColor(100, 100, 100);
      doc.rect(10, 10, 190, 25, 'D');
    } else {
      doc.setFillColor(15, 15, 15);
      doc.rect(0, 0, 210, 45, 'F');
    }

    // Header Content
    doc.setFontSize(24);
    const headerTextColor = settings.theme === 'minimal' ? [20, 20, 20] : [255, 255, 255];
    doc.setTextColor(headerTextColor[0], headerTextColor[1], headerTextColor[2]);
    doc.setFont(settings.fontFamily, 'bold');
    
    const title = cityName.toUpperCase();
    const titleWidth = doc.getTextWidth(title);
    let titleX = 14;
    if (settings.titleAlignment === 'center') titleX = (210 - titleWidth) / 2;
    if (settings.titleAlignment === 'right') titleX = 196 - titleWidth;
    
    doc.text(title, titleX, 22);
    
    doc.setFontSize(10);
    doc.setFont(settings.fontFamily, 'normal');
    const subTextColor = settings.theme === 'minimal' ? [100, 100, 100] : [150, 150, 150];
    doc.setTextColor(subTextColor[0], subTextColor[1], subTextColor[2]);
    const paydayText = data.paydayInterval ? ` • INTERVALO SALARIAL: ${data.paydayInterval.toUpperCase()}` : '';
    const subTitle = `RELATÓRIO DE ECONOMIA PREMIUM${paydayText}`;
    const subTitleWidth = doc.getTextWidth(subTitle);
    let subTitleX = 14;
    if (settings.titleAlignment === 'center') subTitleX = (210 - subTitleWidth) / 2;
    if (settings.titleAlignment === 'right') subTitleX = 196 - subTitleWidth;
    
    doc.text(subTitle, subTitleX, 30);
  }
  
  let currentY = settings.showHeader ? 55 : 20;

  MODULES.forEach((module) => {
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

    if (settings.theme === 'brutalist') {
      doc.setFillColor(0, 0, 0);
      doc.rect(14, currentY - 8, 182, 12, 'F');
      doc.setTextColor(255, 255, 255);
    } else if (settings.theme === 'minimal') {
      doc.setTextColor(0, 0, 0);
      doc.setDrawColor(...primaryRgb);
      doc.setLineWidth(0.5);
      doc.line(14, currentY + 2, 196, currentY + 2);
    } else {
      doc.setFillColor(240, 240, 240);
      doc.rect(14, currentY - 8, 182, 12, 'F');
      doc.setTextColor(20, 20, 20);
    }

    doc.setFontSize(14);
    doc.setFont(settings.fontFamily, 'bold');
    
    const modTitle = module.title.toUpperCase();
    const modTitleWidth = doc.getTextWidth(modTitle);
    let modTitleX = 18;
    if (settings.titleAlignment === 'center') modTitleX = (210 - modTitleWidth) / 2;
    if (settings.titleAlignment === 'right') modTitleX = 192 - modTitleWidth;
    
    doc.text(modTitle, modTitleX, currentY);
    currentY += 15;

    Object.keys(grouped).sort().forEach(category => {
      const categoryItems = grouped[category];

      if (currentY > 250) {
        doc.addPage();
        currentY = 20;
      }

      // Category Header with Color
      if (settings.theme === 'minimal') {
        doc.setTextColor(...primaryRgb);
        doc.setFontSize(10);
        doc.text(`// ${category.toUpperCase()}`, 14, currentY + 1);
      } else {
        doc.setFillColor(...primaryRgb);
        doc.rect(14, currentY - 5, 182, 8, 'F');
        doc.setFontSize(9);
        doc.setTextColor(255, 255, 255);
        doc.text(`> ${category.toUpperCase()}`, 18, currentY + 1);
      }
      currentY += 8;

      // Table Configuration based on Module
      let head = [['ITEM / CARGO', 'VALOR FINAL']];
      let tableData = categoryItems.map(item => [
        item.name,
        new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)
      ]);
      let columnStyles: any = {
        1: { halign: 'right', fontStyle: 'bold', textColor: primaryRgb }
      };

      if (module.id === 'leis') {
        head = [['ARTIGO / CRIME', 'TEMPO', 'MULTA', 'FIANÇA']];
        tableData = categoryItems.map(item => [
          item.name,
          `${item.jailTime || 0} min`,
          new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price),
          item.bailAmount ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.bailAmount) : 'NÃO'
        ]);
        columnStyles = {
          1: { halign: 'center' },
          2: { halign: 'right', fontStyle: 'bold', textColor: [200, 0, 0] },
          3: { halign: 'right', fontStyle: 'bold', textColor: [0, 0, 200] }
        };
      }

      const tableTheme = settings.theme === 'minimal' ? 'plain' : 
                         settings.theme === 'brutalist' ? 'grid' : 'striped';

      autoTable(doc, {
        startY: currentY,
        head: head,
        body: tableData,
        theme: tableTheme as any,
        headStyles: { 
          fillColor: settings.theme === 'brutalist' ? [0, 0, 0] : [40, 40, 40],
          textColor: [255, 255, 255],
          fontSize: settings.compactMode ? 7 : 8,
          fontStyle: 'bold',
          halign: 'left',
          lineWidth: settings.theme === 'brutalist' ? 0.5 : 0,
          lineColor: [255, 255, 255]
        },
        columnStyles: columnStyles,
        styles: {
          fontSize: settings.compactMode ? 7 : 8,
          cellPadding: settings.compactMode ? 1 : 2,
          font: settings.fontFamily,
          lineWidth: settings.showBorders ? 0.1 : 0,
          lineColor: [200, 200, 200]
        },
        margin: { left: 14, right: 14 },
        didDrawPage: (data: any) => {
          // Footer
          if (settings.showTimestamp) {
            doc.setFontSize(8);
            doc.setTextColor(150, 150, 150);
            doc.text(`Gerado em ${timestamp} • Página ${data.pageNumber}`, 14, 285);
          }
        }
      });

      currentY = (doc as any).lastAutoTable.finalY + (settings.compactMode ? 8 : 15);
    });
    
    currentY += 5;
  });

  doc.save(`economia_${data.cityName || 'rp_city'}.pdf`);
};
