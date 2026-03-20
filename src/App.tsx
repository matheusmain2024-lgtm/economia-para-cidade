import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { ModuleView } from './components/ModuleView';
import { ConfirmationModal } from './components/ConfirmationModal';
import { EconomyData, EconomyItem, Difficulty } from './types';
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
        modules: mergedModules
      };
    } catch (e) {
      return INITIAL_DATA;
    }
  });

  const [activeModule, setActiveModule] = useState<string | null>(null);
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
    <div className="bg-[#0a0a0a] min-h-screen">
      <AnimatePresence mode="wait">
        {activeModule ? (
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
