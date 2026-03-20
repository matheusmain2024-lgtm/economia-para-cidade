export interface EconomyItem {
  id: string;
  name: string;
  price: number;
  category?: string; // For sub-categories if needed
  jailTime?: number; // For Constitution module
  bailAmount?: number; // For Constitution module
}

export interface EconomyModule {
  id: string;
  title: string;
  subtitle: string;
  icon: string; // Lucide icon name
  items: EconomyItem[];
}

export type Difficulty = 'facil' | 'medio' | 'dificil' | 'muito_dificil';

export interface PDFSettings {
  primaryColor: string;
  showHeader: boolean;
  showTimestamp: boolean;
  compactMode: boolean;
  fontFamily: 'helvetica' | 'courier' | 'times';
  titleAlignment: 'left' | 'center' | 'right';
  theme: 'modern' | 'minimal' | 'brutalist' | 'classic';
  showBorders: boolean;
}

export interface EconomyData {
  cityName: string;
  difficulty: Difficulty;
  paydayInterval?: string;
  pdfSettings?: PDFSettings;
  modules: {
    [moduleId: string]: EconomyItem[];
  };
}
