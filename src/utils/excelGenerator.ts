import * as XLSX from 'xlsx';
import { EconomyData } from '../types';
import { MODULES } from '../constants';
import { getMultipliers } from './economy';

export const generateExcel = (data: EconomyData) => {
  const wb = XLSX.utils.book_new();

  MODULES.forEach((module) => {
    const items = data.modules[module.id] || [];
    if (items.length === 0) return;

    // Sort items by category then name
    const sortedItems = [...items].sort((a, b) => {
      const catA = a.category || 'Geral';
      const catB = b.category || 'Geral';
      if (catA !== catB) return catA.localeCompare(catB);
      return a.name.localeCompare(b.name);
    });

    const wsData = [
      ['Categoria', 'Nome', 'Preço'],
      ...sortedItems.map(item => [
        item.category || 'Geral',
        item.name, 
        item.price
      ])
    ];

    const ws = XLSX.utils.aoa_to_sheet(wsData);
    
    // Set column widths
    ws['!cols'] = [
      { wch: 20 }, // Categoria
      { wch: 30 }, // Nome
      { wch: 15 }, // Preço
    ];

    XLSX.utils.book_append_sheet(wb, ws, module.title.substring(0, 31)); // Excel sheet name limit
  });

  XLSX.writeFile(wb, `economia_${data.cityName || 'rp_city'}.xlsx`);
};
