import { 
  Package, 
  Users, 
  Banknote, 
  MapPin, 
  Store, 
  Hammer, 
  Car, 
  Building2, 
  Scale, 
  Gem, 
  Zap, 
  Gift, 
  AlertCircle, 
  Wrench,
  Briefcase
} from 'lucide-react';
import { EconomyData } from './types';

export const MODULES = [
  { id: 'itens', title: 'Itens', subtitle: 'Acessar modulo', icon: Package },
  { id: 'facs-orgs', title: 'Facs/Orgs', subtitle: 'Acessar modulo', icon: Users },
  { id: 'salarios', title: 'Salários Orgs', subtitle: 'Acessar modulo', icon: Banknote },
  { id: 'empregos', title: 'Empregos Legais', subtitle: 'Acessar modulo', icon: Briefcase },
  { id: 'cds', title: 'CDS de Fac/Org', subtitle: 'Acessar modulo', icon: MapPin },
  { id: 'lojas', title: 'Lojas', subtitle: 'Acessar modulo', icon: Store },
  { id: 'crafts', title: 'Crafts', subtitle: 'Acessar modulo', icon: Hammer },
  { id: 'carros', title: 'Carros', subtitle: 'Acessar modulo', icon: Car },
  { id: 'concessionarias', title: 'Concessionarias', subtitle: 'Acessar modulo', icon: Building2 },
  { id: 'leis', title: 'Leis', subtitle: 'Acessar modulo', icon: Scale },
  { id: 'loja-vip', title: 'Preço Loja VIP', subtitle: 'Acessar modulo', icon: Gem },
  { id: 'roubos', title: 'Roubos/Acoes/Demais', subtitle: 'Acessar modulo', icon: Zap },
  { id: 'recompensas', title: 'Recompensas de Acoes', subtitle: 'Acessar modulo', icon: Gift },
  { id: 'multas', title: 'Multas e Penalidades', subtitle: 'Acessar modulo', icon: AlertCircle },
  { id: 'mecanica', title: 'Valores Mecânica', subtitle: 'Acessar modulo', icon: Wrench },
];

export const INITIAL_DATA: EconomyData = {
  cityName: 'Cidade RP',
  difficulty: 'medio',
  paydayInterval: '30 minutos',
  modules: {
    salarios: [
      // ROTA
      { id: 's1', name: 'Soldado', price: 4000, category: 'ROTA' },
      { id: 's2', name: 'Cabo', price: 4500, category: 'ROTA' },
      { id: 's3', name: 'Sargento', price: 5000, category: 'ROTA' },
      { id: 's4', name: 'Tenente', price: 6000, category: 'ROTA' },
      { id: 's5', name: 'Capitão', price: 7500, category: 'ROTA' },
      { id: 's6', name: 'Major', price: 9000, category: 'ROTA' },
      { id: 's7', name: 'Tenente-Coronel', price: 11000, category: 'ROTA' },
      { id: 's8', name: 'Coronel', price: 15000, category: 'ROTA' },
      // PMESP
      { id: 's9', name: 'Soldado', price: 3500, category: 'PMESP' },
      { id: 's10', name: 'Cabo', price: 4000, category: 'PMESP' },
      { id: 's11', name: 'Sargento', price: 4500, category: 'PMESP' },
      { id: 's12', name: 'Tenente', price: 5500, category: 'PMESP' },
      { id: 's13', name: 'Capitão', price: 7000, category: 'PMESP' },
      { id: 's14', name: 'Coronel', price: 12000, category: 'PMESP' },
      // SAMU
      { id: 's23', name: 'Resgatista', price: 4000, category: 'SAMU' },
      { id: 's24', name: 'Médico', price: 9000, category: 'SAMU' },
      { id: 's24a', name: 'Diretor', price: 15000, category: 'SAMU' },
      // MECÂNICO
      { id: 's25', name: 'Estagiário', price: 2500, category: 'MECÂNICA' },
      { id: 's26', name: 'Master', price: 5500, category: 'MECÂNICA' },
      { id: 's26a', name: 'Dono', price: 10000, category: 'MECÂNICA' },
    ],
    empregos: [
      { id: 'e1', name: 'Lixeiro', price: 1500, category: 'Serviços' },
      { id: 'e2', name: 'Motorista de Ônibus', price: 2000, category: 'Transporte' },
      { id: 'e3', name: 'Caminhoneiro', price: 3500, category: 'Logística' },
      { id: 'e4', name: 'Pescador', price: 1200, category: 'Produção' },
      { id: 'e5', name: 'Minerador', price: 2500, category: 'Produção' },
      { id: 'e6', name: 'Lenhador', price: 1800, category: 'Produção' },
      { id: 'e7', name: 'Sedex', price: 1600, category: 'Logística' },
    ],
    mecanica: [
      { id: 'm1', name: 'FULLTUNING', price: 50000, category: 'Tuning' },
      { id: 'm2', name: 'PINTURA', price: 2500, category: 'Estética' },
      { id: 'm3', name: 'REPARO', price: 500, category: 'Manutenção' },
      { id: 'm4', name: 'PNEU', price: 1000, category: 'Peças' },
      { id: 'm5', name: 'CHAVE INGLESA', price: 200, category: 'Ferramentas' },
    ],
    itens: [
      { id: 'i1', name: 'PÃO', price: 10, category: 'Alimentos' },
      { id: 'i2', name: 'ÁGUA', price: 5, category: 'Bebidas' },
      { id: 'i3', name: 'MOCHILA', price: 500, category: 'Utilidades' },
      { id: 'i4', name: 'RÁDIO', price: 250, category: 'Comunicação' },
      { id: 'i5', name: 'CELULAR', price: 1000, category: 'Comunicação' },
      { id: 'i6', name: 'GLOCK', price: 15000, category: 'Ilegal' },
      { id: 'i7', name: 'KIT REPARO', price: 1500, category: 'Utilidades' },
      { id: 'i8', name: 'BANDAGEM', price: 200, category: 'Médico' },
      { id: 'i9', name: 'MEDKIT', price: 1000, category: 'Médico' },
      { id: 'i10', name: 'HAMBURGUER', price: 25, category: 'Alimentos' },
      { id: 'i11', name: 'REFRIGERANTE', price: 15, category: 'Bebidas' },
    ],
    carros: [
      { id: 'c1', name: 'SULTAN', price: 150000, category: 'Sedans' },
      { id: 'c2', name: 'ADDER', price: 2500000, category: 'Super' },
      { id: 'c3', name: 'T20', price: 3000000, category: 'Super' },
      { id: 'c4', name: 'ZENTORNO', price: 1800000, category: 'Super' },
      { id: 'c5', name: 'PANTO', price: 25000, category: 'Compactos' },
      { id: 'c6', name: 'BATI 801', price: 80000, category: 'Motos' },
      { id: 'c7', name: 'SANCHEZ', price: 45000, category: 'Motos' },
    ]
  }
};
