import React from 'react';
import { motion } from 'motion/react';
import { MODULES } from '../constants';
import { LayoutDashboard, Download, FileSpreadsheet, FileText, TrendingUp, TrendingDown, Minus, Zap } from 'lucide-react';
import { EconomyData, Difficulty } from '../types';

interface DashboardProps {
  onSelectModule: (moduleId: string) => void;
  data: EconomyData;
  onDownloadPDF: () => void;
  onDownloadExcel: () => void;
  onUpdateCityName: (name: string) => void;
  onResetData: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  onSelectModule, 
  data, 
  onDownloadPDF, 
  onDownloadExcel,
  onUpdateCityName,
  onResetData
}) => {

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#151515] border border-white/5 rounded-2xl p-8 mb-8 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex items-center gap-4 flex-1">
              <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                <LayoutDashboard className="w-8 h-8 text-white/80" />
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  value={data.cityName}
                  onChange={(e) => onUpdateCityName(e.target.value)}
                  placeholder="Nome da Cidade"
                  className="text-2xl font-bold bg-transparent border-none focus:outline-none focus:ring-0 placeholder:text-white/20 w-full"
                />
                <p className="text-white/40 text-sm mt-1">Gestão premium dos módulos da economia da cidade RP</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={onDownloadPDF}
                className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all group"
              >
                <FileText className="w-5 h-5 text-white/60 group-hover:text-white" />
                <span className="text-sm font-medium">PDF</span>
              </button>
              <button 
                onClick={onDownloadExcel}
                className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all group"
              >
                <FileSpreadsheet className="w-5 h-5 text-white/60 group-hover:text-white" />
                <span className="text-sm font-medium">Excel</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MODULES.map((module, index) => {
            const itemCount = data.modules[module.id]?.length || 0;
            const Icon = module.icon;
            
            return (
              <motion.button
                key={module.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => onSelectModule(module.id)}
                className="group relative flex items-center justify-between p-6 bg-[#151515] border border-white/5 hover:border-white/20 rounded-2xl transition-all text-left overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex items-center gap-5 relative z-10">
                  <div className="p-4 bg-white/5 rounded-xl border border-white/10 group-hover:bg-white/10 group-hover:scale-110 transition-all">
                    <Icon className="w-6 h-6 text-white/70 group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-white/90 group-hover:text-white transition-colors">
                      {module.title}
                    </h3>
                    <p className="text-white/40 text-sm group-hover:text-white/60 transition-colors">
                      {module.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-end relative z-10">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-white/20 transition-all">
                    <motion.div
                      animate={{ x: [0, 2, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      <svg className="w-4 h-4 text-white/40 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 5l7 7-7 7" />
                      </svg>
                    </motion.div>
                  </div>
                  {itemCount > 0 && (
                    <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-white/20">
                      {itemCount} {itemCount === 1 ? 'item' : 'itens'}
                    </span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 flex flex-col items-center gap-6">
          <button
            onClick={onResetData}
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-red-500/40 hover:text-red-500 transition-colors"
          >
            Resetar Todos os Dados
          </button>
          <p className="text-white/20 text-xs uppercase tracking-[0.2em]">
            RP Economy Manager &copy; 2026 • Premium City Management
          </p>
        </div>
      </div>
    </div>
  );
};
