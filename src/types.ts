export interface EconomyItem {
  id: string;
  name: string;
  price: number;
  category?: string; // For sub-categories if needed
}

export interface EconomyModule {
  id: string;
  title: string;
  subtitle: string;
  icon: string; // Lucide icon name
  items: EconomyItem[];
}

export type Difficulty = 'facil' | 'medio' | 'dificil' | 'muito_dificil';

export interface EconomyData {
  cityName: string;
  difficulty: Difficulty;
  paydayInterval?: string; // Global payday interval (e.g., "30 minutos", "1 hora")
  modules: {
    [moduleId: string]: EconomyItem[];
  };
}
