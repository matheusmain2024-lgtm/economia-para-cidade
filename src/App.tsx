import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { ModuleView } from './components/ModuleView';
import { ConfirmationModal } from './components/ConfirmationModal';
import { EconomyData, EconomyItem, Difficulty, PDFSettings } from './types';
import { generatePDF } from './utils/pdfGenerator';
import { generateExcel } from './utils/excelGenerator';
import { motion, AnimatePresence } from 'motion/react';
import { INITIAL_DATA } from './constants';

const STORAGE_KEY = 'rp_economy_data';

export default function App() {
  const [data, setData] = useState<EconomyData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    try {
      if (!saved) return INITIAL_DATA;
      
      const parsed = JSON.parse(saved);
      // Merge modules to ensure new pre-sets are added if the module was empty
      const mergedModules = { ...INITIAL_DATA.modules };
      
      // Only overwrite if the saved module actually has items
      Object.keys(parsed.modules || {}).forEach(key => {
        if (parsed.modules[key] && parsed.modules[key].length > 0) {
          mergedModules[key] = parsed.modules[key];
        }
      });

      return {
        cityName: parsed.cityName || INITIAL_DATA.cityName,
        difficulty: parsed.difficulty || INITIAL_DATA.difficulty,
        pdfSettings: parsed.pdfSettings || INITIAL_DATA.pdfSettings,
        modules: mergedModules
      };
    } catch (e) {
      return INITIAL_DATA;
    }
  });

  const [activeModule, setActiveModule] = useState<string | null>(null);
  const [showLanding, setShowLanding] = useState(true);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [modalConfig, setModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const handleUpdateModule = (moduleId: string, items: EconomyItem[]) => {
    setData(prev => ({
      ...prev,
      modules: {
        ...prev.modules,
        [moduleId]: items
      }
    }));
  };

  const handleUpdatePaydayInterval = (interval: string) => {
    setData(prev => ({
      ...prev,
      paydayInterval: interval
    }));
  };

  const handleUpdateCityName = (name: string) => {
    setData(prev => ({ ...prev, cityName: name }));
  };

  const handleUpdatePDFSettings = (settings: PDFSettings) => {
    setData(prev => ({ ...prev, pdfSettings: settings }));
  };

  const handleResetData = () => {
    setModalConfig({
      isOpen: true,
      title: 'Resetar Dados',
      message: 'Tem certeza que deseja resetar todos os dados para o padrão? Isso apagará suas alterações atuais.',
      onConfirm: () => {
        setData(INITIAL_DATA);
      }
    });
  };

  return (
    <div className="bg-[#000814] min-h-screen selection:bg-blue-500/30">
      <AnimatePresence mode="wait">
        {showLanding ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#001f3f] via-[#000814] to-[#001f3f]"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center space-y-8"
            >
              <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter uppercase italic">
                FAÇA SUA <br />
                <span className="text-blue-500">ECONOMIA</span>
              </h1>
              <p className="text-white/40 text-lg uppercase tracking-[0.3em] font-medium">
                CRIADO POR DEYEEEEEEEE
              </p>
              
              <div className="max-w-xs mx-auto space-y-4">
                <div className="relative group">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setPasswordError(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        if (password === 'deye87') {
                          setShowLanding(false);
                        } else {
                          setPasswordError(true);
                        }
                      }
                    }}
                    placeholder="DIGITE A SENHA"
                    className={`w-full px-6 py-4 bg-white/5 border-2 rounded-2xl text-center text-white font-bold tracking-[0.2em] placeholder:text-white/10 focus:outline-none transition-all ${
                      passwordError ? 'border-red-500/50 bg-red-500/5' : 'border-blue-500/20 focus:border-blue-500/50'
                    }`}
                  />
                  {passwordError && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-[10px] font-bold uppercase tracking-widest mt-2"
                    >
                      Senha Incorreta! Tente novamente.
                    </motion.p>
                  )}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (password === 'deye87') {
                      setShowLanding(false);
                    } else {
                      setPasswordError(true);
                    }
                  }}
                  className="w-full px-12 py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl text-xl shadow-[0_0_30px_rgba(37,99,235,0.3)] transition-all uppercase tracking-widest"
                >
                  Começar
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        ) : activeModule ? (
          <motion.div
            key="module-view"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <ModuleView
              moduleId={activeModule}
              items={data.modules[activeModule] || []}
              difficulty={data.difficulty}
              paydayInterval={data.paydayInterval}
              onBack={() => setActiveModule(null)}
              onSave={(items) => handleUpdateModule(activeModule, items)}
              onUpdatePaydayInterval={handleUpdatePaydayInterval}
            />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <Dashboard
              data={data}
              onSelectModule={setActiveModule}
              onDownloadPDF={() => generatePDF(data)}
              onDownloadExcel={() => generateExcel(data)}
              onUpdateCityName={handleUpdateCityName}
              onUpdatePDFSettings={handleUpdatePDFSettings}
              onResetData={handleResetData}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmationModal
        isOpen={modalConfig.isOpen}
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
        onConfirm={modalConfig.onConfirm}
        title={modalConfig.title}
        message={modalConfig.message}
      />
    </div>
  );
}
