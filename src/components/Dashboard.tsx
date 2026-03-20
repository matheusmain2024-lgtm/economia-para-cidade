import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MODULES } from '../constants';
import { LayoutDashboard, Download, FileSpreadsheet, FileText, TrendingUp, TrendingDown, Minus, Zap, Eye, EyeOff } from 'lucide-react';
import { EconomyData, Difficulty, PDFSettings } from '../types';
import { PDFPreview } from './PDFPreview';

interface DashboardProps {
  onSelectModule: (moduleId: string) => void;
  data: EconomyData;
  onDownloadPDF: () => void;
  onDownloadExcel: () => void;
  onUpdateCityName: (name: string) => void;
  onUpdatePDFSettings: (settings: PDFSettings) => void;
  onResetData: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  onSelectModule, 
  data, 
  onDownloadPDF, 
  onDownloadExcel,
  onUpdateCityName,
  onUpdatePDFSettings,
  onResetData
}) => {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="min-h-screen bg-[#000814] text-white flex font-sans overflow-hidden">
      {/* Main Content */}
      <div className={`flex-1 overflow-y-auto p-8 transition-all duration-500 ${showPreview ? 'pr-4' : ''}`}>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#001f3f]/40 border border-blue-500/10 rounded-2xl p-8 mb-8 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="flex items-center gap-4 flex-1">
                <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                  <LayoutDashboard className="w-8 h-8 text-blue-400" />
                </div>
                <div className="flex-1">
                  <input
                    type="text"
                    value={data.cityName}
                    onChange={(e) => onUpdateCityName(e.target.value)}
                    placeholder="Nome da Cidade"
                    className="text-2xl font-bold bg-transparent border-none focus:outline-none focus:ring-0 placeholder:text-white/20 w-full"
                  />
                  <p className="text-white/40 text-sm mt-1 uppercase tracking-widest">Painel de Controle Econômico</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button 
                  onClick={() => setShowPreview(!showPreview)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all group border ${showPreview ? 'bg-blue-500 text-white border-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.3)]' : 'bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/20 text-blue-400'}`}
                >
                  {showPreview ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  <span className="text-sm font-bold uppercase tracking-widest">{showPreview ? 'Fechar Preview' : 'Preview PDF'}</span>
                </button>
                <button 
                  onClick={onDownloadPDF}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded-xl transition-all group"
                >
                  <FileText className="w-5 h-5 text-blue-400 group-hover:text-blue-300" />
                  <span className="text-sm font-bold uppercase tracking-widest">Exportar PDF</span>
                </button>
                <button 
                  onClick={onDownloadExcel}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded-xl transition-all group"
                >
                  <FileSpreadsheet className="w-5 h-5 text-blue-400 group-hover:text-blue-300" />
                  <span className="text-sm font-bold uppercase tracking-widest">Exportar Excel</span>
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
                  className="group relative flex items-center justify-between p-6 bg-[#001f3f]/20 border border-blue-500/10 hover:border-blue-500/40 rounded-2xl transition-all text-left overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="flex items-center gap-5 relative z-10">
                    <div className="p-4 bg-blue-500/10 rounded-xl border border-blue-500/20 group-hover:bg-blue-500/20 group-hover:scale-110 transition-all">
                      <Icon className="w-6 h-6 text-blue-400 group-hover:text-blue-300" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white/90 group-hover:text-white transition-colors uppercase tracking-tight">
                        {module.title}
                      </h3>
                      {module.subtitle && (
                        <p className="text-white/40 text-sm group-hover:text-white/60 transition-colors">
                          {module.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end relative z-10">
                    <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20 group-hover:bg-blue-500/30 transition-all">
                      <motion.div
                        animate={{ x: [0, 2, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        <svg className="w-4 h-4 text-blue-400 group-hover:text-blue-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 5l7 7-7 7" />
                        </svg>
                      </motion.div>
                    </div>
                    {itemCount > 0 && (
                      <span className="mt-2 text-[10px] font-bold uppercase tracking-widest text-blue-400/40">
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
            <p className="text-blue-400/40 text-xs uppercase tracking-[0.2em] font-bold">
              Feito por Deyee
            </p>
          </div>
        </div>
      </div>

      {/* Preview Sidebar */}
      <AnimatePresence>
        {showPreview && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-[450px] shrink-0 z-40"
          >
            <PDFPreview 
              data={data} 
              onUpdateSettings={onUpdatePDFSettings} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

