import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MODULES } from '../constants';
import { EconomyItem, Difficulty } from '../types';
import { ArrowLeft, Plus, Trash2, Save, DollarSign, Tag, FileText, Search, Car, Package, Briefcase, Wrench, Hammer, TrendingUp, TrendingDown, Camera, Loader2, X, Banknote } from 'lucide-react';
import { getMultipliers } from '../utils/economy';
import { scanLawsFromImage } from '../services/geminiService';

interface ModuleViewProps {
  moduleId: string;
  items: EconomyItem[];
  difficulty: Difficulty;
  paydayInterval?: string;
  onBack: () => void;
  onSave: (items: EconomyItem[]) => void;
  onUpdatePaydayInterval?: (interval: string) => void;
}

export const ModuleView: React.FC<ModuleViewProps> = ({ 
  moduleId, 
  items, 
  difficulty, 
  paydayInterval,
  onBack, 
  onSave,
  onUpdatePaydayInterval
}) => {
  const module = MODULES.find(m => m.id === moduleId);
  const [localItems, setLocalItems] = useState<EconomyItem[]>(items);
  const [newItem, setNewItem] = useState<Partial<EconomyItem>>({ name: '', price: 0, category: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [addingToCategory, setAddingToCategory] = useState<string | null>(null);
  const [newCategoryName, setNewCategoryName] = useState('');

  const multiplier = 1;

  const groupedItems = useMemo(() => {
    const filtered = localItems.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.category || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    const groups: { [key: string]: EconomyItem[] } = {};
    filtered.forEach(item => {
      const cat = item.category || 'Geral';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(item);
    });
    return groups;
  }, [localItems, searchTerm]);

  if (!module) return null;

  const handleAddItem = (category: string) => {
    if (!newItem.name || newItem.price === undefined) return;
    
    const item: EconomyItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: newItem.name,
      price: newItem.price,
      category: category
    };

    setLocalItems([...localItems, item]);
    setNewItem({ name: '', price: 0, category: '' });
    setAddingToCategory(null);
  };

  const handleCreateCategory = () => {
    if (!newCategoryName.trim()) return;
    
    // To "create" a category, we add a dummy item or just ensure the category exists in the grouped view.
    // Since the view is derived from items, we can add a placeholder or just wait for the first item.
    // However, the user wants to "create" it. Let's add a hidden/empty item or just alert that they can now add items to it.
    // Actually, a better way is to just set the addingToCategory state to this new name so the form appears.
    setAddingToCategory(newCategoryName.trim());
    setNewCategoryName('');
  };

  const handleRemoveItem = (id: string) => {
    setLocalItems(localItems.filter(item => item.id !== id));
  };

  const handleSave = () => {
    onSave(localItems);
    onBack();
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      try {
        const scannedItems = await scanLawsFromImage(base64);
        const newItemsWithIds = scannedItems.map((item: any) => ({
          ...item,
          id: Math.random().toString(36).substr(2, 9)
        }));
        setLocalItems([...localItems, ...newItemsWithIds]);
      } catch (error) {
        alert(error instanceof Error ? error.message : "Erro ao escanear imagem");
      } finally {
        setIsScanning(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const Icon = module.icon;

  const renderItem = (item: EconomyItem) => {
    // Specialized layouts based on moduleId
    switch (moduleId) {
      case 'carros':
        return (
          <div key={item.id} className="flex items-center justify-between p-4 bg-white/[0.02] hover:bg-white/[0.05] rounded-xl border border-white/5 group transition-all">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-white/5 rounded-lg group-hover:bg-white/10 transition-colors">
                <Car className="w-5 h-5 text-white/40" />
              </div>
              <div>
                <p className="font-bold text-sm tracking-tight">{item.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm font-mono font-bold text-emerald-400">{formatCurrency(item.price)}</p>
                <p className="text-[10px] text-white/20 font-medium uppercase tracking-wider">Revenda: {formatCurrency(item.price * 0.7)}</p>
              </div>
              <button onClick={() => handleRemoveItem(item.id)} className="p-2 text-red-500/20 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      case 'salarios':
      case 'empregos':
        return (
          <div key={item.id} className="flex items-center justify-between p-3 bg-white/[0.02] hover:bg-white/[0.05] rounded-xl border border-white/5 group transition-all">
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 flex items-center justify-center bg-white/5 rounded-lg text-[10px] font-bold text-white/40 group-hover:text-white/80 transition-colors">
                {item.name.substring(0, 2).toUpperCase()}
              </div>
              <p className="font-bold text-sm tracking-tight">{item.name}</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex flex-col items-end">
                <div className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <p className="text-xs font-mono font-bold text-blue-400">{formatCurrency(item.price)}</p>
                </div>
              </div>
              <button onClick={() => handleRemoveItem(item.id)} className="p-2 text-red-500/20 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      case 'itens':
        return (
          <div key={item.id} className="flex items-center justify-between p-3 bg-white/[0.02] hover:bg-white/[0.05] rounded-xl border border-white/5 group transition-all">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-emerald-500/5 rounded-lg">
                <Package className="w-4 h-4 text-emerald-500/40" />
              </div>
              <div>
                <p className="font-bold text-sm tracking-tight">{item.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm font-mono font-bold text-white/80">{formatCurrency(item.price)}</p>
              </div>
              <button onClick={() => handleRemoveItem(item.id)} className="p-2 text-red-500/20 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      case 'mecanica':
        return (
          <div key={item.id} className="flex items-center justify-between p-3 bg-white/[0.02] hover:bg-white/[0.05] rounded-xl border border-white/5 group transition-all">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-orange-500/5 rounded-lg">
                <Wrench className="w-4 h-4 text-orange-500/40" />
              </div>
              <p className="font-bold text-sm tracking-tight">{item.name}</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm font-mono font-bold text-orange-400">{formatCurrency(item.price)}</p>
                <p className="text-[10px] text-white/20 uppercase tracking-widest">Mão de Obra</p>
              </div>
              <button onClick={() => handleRemoveItem(item.id)} className="p-2 text-red-500/20 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      case 'crafts':
        return (
          <div key={item.id} className="flex items-center justify-between p-3 bg-white/[0.02] hover:bg-white/[0.05] rounded-xl border border-white/5 group transition-all">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-purple-500/5 rounded-lg">
                <Hammer className="w-4 h-4 text-purple-500/40" />
              </div>
              <p className="font-bold text-sm tracking-tight">{item.name}</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm font-mono font-bold text-purple-400">{formatCurrency(item.price)}</p>
                <p className="text-[10px] text-white/20 uppercase tracking-widest">Custo de Produção</p>
              </div>
              <button onClick={() => handleRemoveItem(item.id)} className="p-2 text-red-500/20 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      default:
        return (
          <div key={item.id} className="flex items-center justify-between p-3 bg-white/[0.02] hover:bg-white/[0.05] rounded-xl border border-white/5 group transition-all">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-white/5 rounded-lg">
                <Tag className="w-4 h-4 text-white/40" />
              </div>
              <p className="font-bold text-sm tracking-tight">{item.name}</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-sm font-mono font-bold text-white/80">{formatCurrency(item.price)}</p>
              </div>
              <button onClick={() => handleRemoveItem(item.id)} className="p-2 text-red-500/20 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col font-sans">
      {/* Header */}
      <div className="p-6 border-b border-white/5 bg-[#111] flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all group"
          >
            <ArrowLeft className="w-6 h-6 text-white/60 group-hover:text-white" />
          </button>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/5 rounded-xl border border-white/10">
              <Icon className="w-8 h-8 text-white/80" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{module.title}</h1>
              <div className="flex items-center gap-2">
                <p className="text-white/40 text-sm">Gerencie os itens e preços deste módulo</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {moduleId === 'leis' && (
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
                disabled={isScanning}
              />
              <button 
                className={`flex items-center gap-2 px-6 py-3 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded-xl transition-all font-bold text-blue-400 ${isScanning ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isScanning ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Camera className="w-5 h-5" />
                )}
                {isScanning ? 'Escaneando...' : 'Escanear Planilha'}
              </button>
            </div>
          )}
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
            <input
              type="text"
              placeholder="Buscar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-white/30 transition-all"
            />
          </div>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 px-8 py-3 bg-white text-black hover:bg-white/90 rounded-xl transition-all font-bold"
          >
            <Save className="w-5 h-5" />
            Salvar Alterações
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Create Category Form */}
          <div className="bg-[#151515] border border-white/5 rounded-2xl p-6 shadow-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex-1">
                <h2 className="text-sm font-bold mb-4 flex items-center gap-2 text-white/60">
                  <Plus className="w-4 h-4" />
                  Criar Nova Categoria
                </h2>
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Nome da Categoria (ex: ROTA, ALIMENTOS, ARMAS)"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleCreateCategory()}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-white/30 transition-all"
                  />
                  <button
                    onClick={handleCreateCategory}
                    className="px-8 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl transition-all font-bold text-sm border border-white/10 whitespace-nowrap"
                  >
                    Criar Categoria
                  </button>
                </div>
              </div>

              {moduleId === 'salarios' && (
                <div className="w-full md:w-64">
                  <h2 className="text-sm font-bold mb-4 flex items-center gap-2 text-white/60">
                    <Banknote className="w-4 h-4" />
                    Intervalo de Pagamento
                  </h2>
                  <input
                    type="text"
                    placeholder="Ex: 30 minutos, 1 hora"
                    value={paydayInterval || ''}
                    onChange={(e) => onUpdatePaydayInterval?.(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-white/30 transition-all"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Grouped Content */}
          <AnimatePresence mode="popLayout">
            {/* Show the "Adding New Category" form if it doesn't exist yet */}
            {addingToCategory && !groupedItems[addingToCategory] && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#151515] border border-blue-500/30 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-blue-500/20"
              >
                <div className="px-6 py-4 bg-blue-500/5 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                    <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-blue-400">{addingToCategory}</h3>
                  </div>
                </div>
                <div className="p-6 bg-white/[0.02]">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      autoFocus
                      type="text"
                      placeholder="Nome do Item/Cargo"
                      value={newItem.name}
                      onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                      className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-white/30 transition-all"
                    />
                    <input
                      type="number"
                      placeholder="Preço Base"
                      value={newItem.price || ''}
                      onChange={(e) => setNewItem({ ...newItem, price: parseFloat(e.target.value) || 0 })}
                      className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-white/30 transition-all"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAddItem(addingToCategory)}
                        className="flex-1 bg-blue-500 text-white py-3 rounded-xl transition-all font-bold text-sm"
                      >
                        Confirmar
                      </button>
                      <button
                        onClick={() => {
                          setAddingToCategory(null);
                          setNewItem({ name: '', price: 0, category: '' });
                        }}
                        className="px-4 bg-white/5 hover:bg-white/10 text-white/40 py-3 rounded-xl transition-all font-bold text-sm border border-white/10"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {Object.keys(groupedItems).sort().map(category => (
              <motion.div 
                key={category}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#151515] border border-white/5 rounded-2xl overflow-hidden shadow-2xl"
              >
                {/* Category Header */}
                <div className="px-6 py-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                    <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-white/90">{category}</h3>
                  </div>
                  <button 
                    onClick={() => setAddingToCategory(category === addingToCategory ? null : category)}
                    className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider transition-colors ${addingToCategory === category ? 'text-blue-400' : 'text-white/40 hover:text-white'}`}
                  >
                    {addingToCategory === category ? <X className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                    {addingToCategory === category ? 'Cancelar' : 'Adicionar Cargo/Item'}
                  </button>
                </div>
                
                {/* Inline Add Form */}
                <AnimatePresence>
                  {addingToCategory === category && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-b border-white/5 bg-blue-500/5"
                    >
                      <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <input
                          autoFocus
                          type="text"
                          placeholder="Nome do Item/Cargo"
                          value={newItem.name}
                          onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-white/30 transition-all"
                        />
                        <input
                          type="number"
                          placeholder="Preço Base"
                          value={newItem.price || ''}
                          onChange={(e) => setNewItem({ ...newItem, price: parseFloat(e.target.value) || 0 })}
                          className="bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-white/30 transition-all"
                        />
                        <button
                          onClick={() => handleAddItem(category)}
                          className="bg-blue-500 text-white py-3 rounded-xl transition-all font-bold text-sm shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                        >
                          Confirmar Adição
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Items List */}
                <div className="p-4 space-y-2">
                  {groupedItems[category].map(item => renderItem(item))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {Object.keys(groupedItems).length === 0 && (
            <div className="text-center py-20 text-white/20">
              Nenhum item encontrado.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
