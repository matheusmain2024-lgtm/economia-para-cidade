import React from 'react';
import { motion } from 'motion/react';
import { EconomyData, PDFSettings } from '../types';
import { MODULES } from '../constants';
import { Settings, Palette, Type, Layout, AlignLeft, AlignCenter, AlignRight, Grid, Square, Layers, Check } from 'lucide-react';

interface PDFPreviewProps {
  data: EconomyData;
  onUpdateSettings: (settings: PDFSettings) => void;
}

export const PDFPreview: React.FC<PDFPreviewProps> = ({ data, onUpdateSettings }) => {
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

  const updateSetting = <K extends keyof PDFSettings>(key: K, value: PDFSettings[K]) => {
    onUpdateSettings({ ...settings, [key]: value });
  };

  const colors = [
    '#2563eb', // Blue
    '#16a34a', // Green
    '#dc2626', // Red
    '#9333ea', // Purple
    '#ea580c', // Orange
    '#0891b2', // Cyan
    '#4f46e5', // Indigo
    '#be185d', // Pink
  ];

  return (
    <div className="h-full bg-[#001f3f]/40 border-l border-blue-500/10 flex flex-col backdrop-blur-2xl overflow-hidden">
      {/* Settings Header */}
      <div className="p-6 border-b border-blue-500/10 flex items-center justify-between bg-blue-500/5 shrink-0">
        <div className="flex items-center gap-3">
          <Settings className="w-5 h-5 text-blue-400" />
          <h2 className="font-bold uppercase tracking-widest text-sm">Configurações do PDF</h2>
        </div>
      </div>

      {/* Controls */}
      <div className="p-6 space-y-8 overflow-y-auto flex-1 custom-scrollbar">
        {/* Theme & Style */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white/40 mb-2">
            <Layers className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Estilo & Tema</span>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            {(['modern', 'minimal', 'brutalist', 'classic'] as const).map((t) => (
              <button
                key={t}
                onClick={() => updateSetting('theme', t)}
                className={`px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all ${
                  settings.theme === t 
                    ? 'bg-blue-500 border-blue-400 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]' 
                    : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Alignment */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white/40 mb-2">
            <AlignLeft className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Alinhamento dos Títulos</span>
          </div>
          
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
            {(['left', 'center', 'right'] as const).map((align) => (
              <button
                key={align}
                onClick={() => updateSetting('titleAlignment', align)}
                className={`flex-1 flex items-center justify-center py-2 rounded-lg transition-all ${
                  settings.titleAlignment === align ? 'bg-blue-500 text-white' : 'text-white/40 hover:text-white'
                }`}
              >
                {align === 'left' && <AlignLeft className="w-4 h-4" />}
                {align === 'center' && <AlignCenter className="w-4 h-4" />}
                {align === 'right' && <AlignRight className="w-4 h-4" />}
              </button>
            ))}
          </div>
        </div>

        {/* Color & Font */}
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white/40">
              <Palette className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Cor Primária</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {colors.map(color => (
                <button
                  key={color}
                  onClick={() => updateSetting('primaryColor', color)}
                  className={`w-6 h-6 rounded-full border-2 transition-all ${settings.primaryColor === color ? 'border-white scale-110' : 'border-transparent hover:scale-105'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
              <input 
                type="color" 
                value={settings.primaryColor}
                onChange={(e) => updateSetting('primaryColor', e.target.value)}
                className="w-6 h-6 bg-transparent border-none cursor-pointer rounded-full overflow-hidden"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white/40">
              <Type className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Fonte</span>
            </div>
            <select
              value={settings.fontFamily}
              onChange={(e) => updateSetting('fontFamily', e.target.value as any)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500"
            >
              <option value="helvetica">Sans (Helvetica)</option>
              <option value="times">Serif (Times)</option>
              <option value="courier">Mono (Courier)</option>
            </select>
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-white/40 mb-2">
            <Layout className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Opções de Layout</span>
          </div>
          
          <div className="grid grid-cols-1 gap-2">
            {[
              { key: 'showHeader', label: 'Mostrar Cabeçalho', icon: Layout },
              { key: 'showTimestamp', label: 'Mostrar Timestamp', icon: Type },
              { key: 'compactMode', label: 'Modo Compacto', icon: Grid },
              { key: 'showBorders', label: 'Mostrar Bordas', icon: Square },
            ].map((opt) => (
              <button
                key={opt.key}
                onClick={() => updateSetting(opt.key as any, !settings[opt.key as keyof PDFSettings])}
                className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                  settings[opt.key as keyof PDFSettings]
                    ? 'bg-blue-500/20 border-blue-500/40 text-blue-400'
                    : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center gap-3">
                  <opt.icon className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">{opt.label}</span>
                </div>
                <div className={`w-8 h-4 rounded-full relative transition-colors ${settings[opt.key as keyof PDFSettings] ? 'bg-blue-500' : 'bg-white/20'}`}>
                  <div className={`absolute top-1 w-2 h-2 bg-white rounded-full transition-all ${settings[opt.key as keyof PDFSettings] ? 'left-5' : 'left-1'}`} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Live Preview Simulation */}
        <div className="space-y-4 pb-8">
          <div className="flex items-center justify-between text-white/40">
            <span className="text-[10px] font-bold uppercase tracking-widest">Simulação em Tempo Real</span>
            <span className="text-[8px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full uppercase">A4 Preview</span>
          </div>
          
          <div 
            className={`aspect-[1/1.414] w-full bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col transition-all duration-500 ${
              settings.fontFamily === 'times' ? 'font-serif' : settings.fontFamily === 'courier' ? 'font-mono' : 'font-sans'
            }`}
          >
            {/* Header Simulation */}
            {settings.showHeader && (
              <div 
                className={`p-6 transition-all duration-500 ${
                  settings.theme === 'brutalist' ? 'bg-black border-b-4' : 
                  settings.theme === 'minimal' ? 'bg-white border-b' :
                  settings.theme === 'classic' ? 'bg-[#f5f5f0] border-2 m-2' : 'bg-gray-900'
                }`}
                style={{ 
                  borderColor: settings.theme === 'brutalist' ? settings.primaryColor : '#eee',
                  textAlign: settings.titleAlignment as any
                }}
              >
                <h1 className={`text-xl font-black uppercase tracking-tight ${settings.theme === 'minimal' ? 'text-black' : 'text-white'}`}>
                  {data.cityName || 'RP CITY'}
                </h1>
                <p className={`text-[8px] mt-1 font-bold uppercase tracking-widest ${settings.theme === 'minimal' ? 'text-gray-400' : 'text-white/40'}`}>
                  Relatório de Economia Premium {data.paydayInterval && `• ${data.paydayInterval}`}
                </p>
              </div>
            )}

            <div className="p-6 space-y-6 flex-1 text-black overflow-hidden">
              {MODULES.slice(0, 3).map(module => {
                const items = data.modules[module.id] || [];
                if (items.length === 0) return null;

                return (
                  <div key={module.id} className="space-y-2">
                    <div 
                      className={`p-1 px-2 font-bold text-[10px] uppercase transition-all ${
                        settings.theme === 'brutalist' ? 'bg-black text-white' : 
                        settings.theme === 'minimal' ? 'border-b-2' : 'bg-gray-100'
                      }`}
                      style={{ 
                        borderColor: settings.theme === 'minimal' ? settings.primaryColor : 'transparent',
                        textAlign: settings.titleAlignment as any
                      }}
                    >
                      {module.title}
                    </div>
                    
                    <div className="space-y-1">
                      {settings.theme !== 'minimal' && (
                        <div className="h-4 flex items-center px-2 text-white font-bold text-[8px] uppercase" style={{ backgroundColor: settings.primaryColor }}>
                          &gt; Geral
                        </div>
                      )}
                      
                      {settings.theme === 'minimal' && (
                        <div className="text-[8px] font-bold uppercase mb-1" style={{ color: settings.primaryColor }}>
                          // Geral
                        </div>
                      )}

                      <div className={`border ${settings.showBorders ? 'border-gray-200' : 'border-transparent'} ${settings.theme === 'brutalist' ? 'border-2 border-black' : ''}`}>
                        <div className={`grid grid-cols-2 p-1 px-2 font-bold text-[7px] ${settings.theme === 'brutalist' ? 'bg-black text-white' : 'bg-gray-800 text-white'}`}>
                          <span>ITEM / CARGO</span>
                          <span className="text-right">VALOR FINAL</span>
                        </div>
                        {items.slice(0, settings.compactMode ? 5 : 3).map(item => (
                          <div 
                            key={item.id} 
                            className={`grid grid-cols-2 p-1 px-2 text-[7px] ${
                              settings.theme === 'minimal' ? 'border-b border-gray-50' : 
                              settings.theme === 'modern' ? 'even:bg-gray-50 border-b border-gray-100' : 'border-b border-gray-200'
                            }`}
                          >
                            <span>{item.name}</span>
                            <span className="text-right font-bold" style={{ color: settings.primaryColor }}>
                              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer Simulation */}
            {settings.showTimestamp && (
              <div className="p-4 border-t border-gray-100 text-[6px] text-gray-400 flex justify-between uppercase font-bold">
                <span>Gerado em {new Date().toLocaleDateString()}</span>
                <span>Página 1 de 1</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
