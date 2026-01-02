
import React, { useState, useEffect } from 'react';
import { LogOut, Plus, Trash2, Eye, Printer, Layout, Settings, ShoppingBag, FileText, CheckCircle2, Save, FolderOpen, History } from 'lucide-react';
import { PageFormat, DesignModel, OfferItem, FORMAT_DATA, SavedBatch } from '../types';
import SignPreview from './SignPreview';
import PrintSheet from './PrintSheet';

const LOGO_URL = "https://raw.githubusercontent.com/username/repo/main/logo_hortimais.png"; // Placeholder que aponta para o logo enviado

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [format, setFormat] = useState<PageFormat>(PageFormat.A3);
  const [model, setModel] = useState<DesignModel>(DesignModel.OFERTA);
  const [offers, setOffers] = useState<OfferItem[]>([]);
  const [savedBatches, setSavedBatches] = useState<SavedBatch[]>([]);
  const [currentId, setCurrentId] = useState<string | null>(null);
  
  // Current Form State
  const [productName, setProductName] = useState('Nome do Produto');
  const [nameUpperCase, setNameUpperCase] = useState(true);
  const [description, setDescription] = useState('Descrição completa do produto aqui');
  const [descUpperCase, setDescUpperCase] = useState(false);
  const [price, setPrice] = useState('R$ 99,90');
  const [unit, setUnit] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Se o formato for Splash e o modelo estiver em Hortifruti, reseta para Oferta
  useEffect(() => {
    if (format === PageFormat.SPLASH && model === DesignModel.HORTIFRUTI) {
      setModel(DesignModel.OFERTA);
    }
  }, [format]);

  useEffect(() => {
    const stored = localStorage.getItem('hortimais_batches');
    if (stored) {
      try {
        setSavedBatches(JSON.parse(stored));
      } catch (e) {
        console.error("Erro ao carregar lotes salvos", e);
      }
    }
  }, []);

  const saveBatch = () => {
    if (offers.length === 0) {
      alert("Adicione pelo menos uma oferta para salvar o lote.");
      return;
    }
    const batchName = prompt("Dê um nome para este lote:", `Lote ${new Date().toLocaleDateString()}`);
    if (!batchName) return;
    const newBatch: SavedBatch = {
      id: Date.now().toString(),
      name: batchName,
      timestamp: Date.now(),
      offers: [...offers]
    };
    const updatedBatches = [newBatch, ...savedBatches];
    setSavedBatches(updatedBatches);
    localStorage.setItem('hortimais_batches', JSON.stringify(updatedBatches));
    alert("Lote salvo com sucesso!");
  };

  const loadBatch = (batch: SavedBatch) => {
    if (confirm(`Deseja carregar o lote "${batch.name}"? Isso substituirá o lote atual.`)) {
      setOffers(batch.offers);
      clearForm();
    }
  };

  const deleteSavedBatch = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Excluir este lote salvo permanentemente?")) {
      const updated = savedBatches.filter(b => b.id !== id);
      setSavedBatches(updated);
      localStorage.setItem('hortimais_batches', JSON.stringify(updated));
    }
  };

  const loadOffer = (offer: OfferItem) => {
    setCurrentId(offer.id);
    setProductName(offer.productName);
    setNameUpperCase(offer.nameUpperCase);
    setDescription(offer.description);
    setDescUpperCase(offer.descUpperCase);
    setPrice(offer.price);
    setUnit(offer.unit);
    setQuantity(offer.quantity || 1);
  };

  const clearForm = () => {
    setCurrentId(null);
    setProductName('');
    setNameUpperCase(true);
    setDescription('');
    setDescUpperCase(false);
    setPrice('');
    setUnit('');
    setQuantity(1);
  };

  const addOrUpdateOffer = () => {
    if (currentId) {
      setOffers(prev => prev.map(o => o.id === currentId ? {
        id: o.id, productName, nameUpperCase, description, descUpperCase, price, unit, quantity
      } : o));
    } else {
      const newOffer: OfferItem = {
        id: Date.now().toString(),
        productName, nameUpperCase, description, descUpperCase, price, unit, quantity
      };
      setOffers(prev => [...prev, newOffer]);
    }
  };

  const deleteOffer = (id: string) => {
    setOffers(prev => prev.filter(o => o.id !== id));
    if (currentId === id) clearForm();
  };

  const handlePrint = () => {
    if (offers.length === 0) {
        alert("Adicione pelo menos uma oferta ao lote para imprimir.");
        return;
    }
    window.print();
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between no-print z-10 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="p-1">
             <img src="https://i.ibb.co/VYvG7zW/logo-hortimais.png" alt="HortiMais Logo" className="w-10 h-10 object-contain" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 leading-tight">HortiMais - Ferramenta de Impressão</h1>
            <p className="text-xs text-slate-500">Gestão profissional de placas de ofertas e precificação</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="flex items-center space-x-2 text-slate-600 hover:text-red-600 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors font-medium text-sm"
        >
          <LogOut size={18} />
          <span>Sair</span>
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden no-print">
        <aside className="w-[400px] border-r border-slate-200 bg-white overflow-y-auto p-6 space-y-8 flex-shrink-0">
          <section className="space-y-4">
            <div className="flex items-center space-x-2 text-slate-800 mb-2">
              <Settings size={20} className="text-green-600" />
              <h2 className="font-bold">Configurações</h2>
            </div>
            
            <div className="space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Formato da Placa</label>
                <select 
                  value={format}
                  onChange={(e) => setFormat(e.target.value as PageFormat)}
                  className="w-full p-2 bg-[#ff8b00] text-white border-none rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-300 transition-shadow font-semibold cursor-pointer"
                >
                  {Object.entries(FORMAT_DATA).map(([key, value]) => (
                    <option key={key} value={key} className="bg-white text-slate-800">{value.label}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Modelo de Design</label>
                <select 
                  value={model}
                  onChange={(e) => setModel(e.target.value as DesignModel)}
                  className="w-full p-2 bg-[#ff8b00] text-white border-none rounded-lg text-sm outline-none focus:ring-2 focus:ring-orange-300 transition-shadow font-semibold cursor-pointer"
                >
                  <option value={DesignModel.OFERTA} className="bg-white text-slate-800">OFERTA (Super Oferta)</option>
                  <option value={DesignModel.APROVEITE} className="bg-white text-slate-800">APROVEITE (Preço Especial)</option>
                  {format !== PageFormat.SPLASH && (
                    <option value={DesignModel.HORTIFRUTI} className="bg-white text-slate-800">HORTIFRUTI</option>
                  )}
                </select>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2 text-slate-800">
                <ShoppingBag size={20} className="text-green-600" />
                <h2 className="font-bold">Lote Atual <span className="text-slate-400 font-normal">({offers.length}/10)</span></h2>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={saveBatch}
                  title="Salvar lote atual"
                  className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                >
                  <Save size={18} />
                </button>
                <button 
                  onClick={addOrUpdateOffer}
                  className="flex items-center space-x-1 bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-slate-800 transition-colors"
                >
                  <Plus size={14} />
                  <span>{currentId ? 'Salvar' : 'Adicionar'}</span>
                </button>
              </div>
            </div>
            <div className="space-y-2 max-h-[250px] overflow-y-auto pr-2">
              {offers.length === 0 ? (
                <div className="text-center py-6 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 text-sm">
                  Nenhuma oferta adicionada ao lote atual
                </div>
              ) : (
                offers.map((offer, idx) => (
                  <div key={offer.id} className={`p-3 rounded-xl border transition-all ${currentId === offer.id ? 'border-green-500 bg-green-50 ring-1 ring-green-500' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
                    <div className="flex justify-between items-start">
                      <div className="flex-1 min-w-0 cursor-pointer" onClick={() => loadOffer(offer)}>
                        <h4 className="font-bold text-slate-800 text-sm truncate">#{idx + 1} {offer.productName || 'Sem nome'}</h4>
                        <p className="text-xs text-slate-500">{offer.price || 'R$ 0,00'} • {offer.quantity} unid.</p>
                      </div>
                      <div className="flex items-center space-x-1 ml-2">
                        <button onClick={() => loadOffer(offer)} className="p-1.5 text-slate-400 hover:text-green-600 hover:bg-white rounded-lg transition-colors">
                          <Eye size={16} />
                        </button>
                        <button onClick={() => deleteOffer(offer.id)} className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-white rounded-lg transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center space-x-2 text-slate-800 mb-2">
              <History size={20} className="text-green-600" />
              <h2 className="font-bold">Lotes Salvos</h2>
            </div>
            <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2">
              {savedBatches.length === 0 ? (
                <div className="text-center py-4 text-slate-400 text-xs italic">
                  Nenhum lote salvo anteriormente
                </div>
              ) : (
                savedBatches.map((batch) => (
                  <div key={batch.id} onClick={() => loadBatch(batch)} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-green-400 hover:bg-white cursor-pointer transition-all group flex items-center justify-between">
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-700 truncate">{batch.name}</h4>
                      <p className="text-[10px] text-slate-400">{new Date(batch.timestamp).toLocaleDateString()} às {new Date(batch.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                      <p className="text-[10px] text-green-600 font-medium">{batch.offers.length} itens</p>
                    </div>
                    <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={(e) => { e.stopPropagation(); loadBatch(batch); }} className="p-1 text-slate-400 hover:text-green-600"><FolderOpen size={14} /></button>
                      <button onClick={(e) => deleteSavedBatch(batch.id, e)} className="p-1 text-slate-400 hover:text-red-600"><Trash2 size={14} /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center space-x-2 text-slate-800 mb-2">
              <FileText size={20} className="text-green-600" />
              <h2 className="font-bold">Editar Item Selecionado</h2>
            </div>
            <div className="space-y-4 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-500 uppercase">Nome do Produto</label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" checked={nameUpperCase} onChange={(e) => setNameUpperCase(e.target.checked)} className="w-3.5 h-3.5 rounded border-slate-300 text-green-600 focus:ring-green-500" />
                    <span className="text-[10px] text-slate-500 uppercase font-bold">CAIXA ALTA</span>
                  </label>
                </div>
                <input 
                  type="text" 
                  value={productName} 
                  onChange={(e) => setProductName(e.target.value)} 
                  placeholder="Ex: Coca-Cola 2L" 
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-green-500 transition-all text-[#000000]" 
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-500 uppercase">Descrição Completa</label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" checked={descUpperCase} onChange={(e) => setDescUpperCase(e.target.checked)} className="w-3.5 h-3.5 rounded border-slate-300 text-green-600 focus:ring-green-500" />
                    <span className="text-[10px] text-slate-500 uppercase font-bold">CAIXA ALTA</span>
                  </label>
                </div>
                <textarea 
                  rows={2} 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)} 
                  placeholder="Descrição opcional..." 
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-green-500 transition-all resize-none text-[#000000]" 
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Preço</label>
                  <input 
                    type="text" 
                    value={price} 
                    onChange={(e) => setPrice(e.target.value)} 
                    placeholder="Ex: R$ 9,90" 
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-green-500 transition-all text-[#000000]" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Unidade</label>
                  <input 
                    type="text" 
                    value={unit} 
                    onChange={(e) => setUnit(e.target.value)} 
                    placeholder="Ex: KG, UN" 
                    className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-green-500 transition-all text-[#000000]" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Quantidade</label>
                <input 
                  type="number" 
                  min="1"
                  value={quantity} 
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} 
                  placeholder="Ex: 5" 
                  className="w-full p-2.5 bg-white border border-slate-200 rounded-lg text-sm outline-none focus:border-green-500 transition-all text-[#000000]" 
                />
              </div>
            </div>
            <div className="flex space-x-2">
               <button onClick={clearForm} className="flex-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase transition-colors py-2 rounded-lg hover:bg-slate-200">Novo Item</button>
               <button onClick={addOrUpdateOffer} className="flex-[2] bg-green-600 text-white text-xs font-bold uppercase transition-colors py-2 rounded-lg hover:bg-green-700 shadow-sm">{currentId ? 'Atualizar Item' : 'Adicionar Item'}</button>
            </div>
          </section>
        </aside>

        <main className="flex-1 bg-slate-100 overflow-y-auto p-12 flex flex-col items-center relative">
          <div className="w-full max-w-4xl flex justify-between items-end mb-6">
            <div className="flex items-center space-x-2 text-slate-800">
              <Layout size={20} className="text-green-600" />
              <h2 className="font-bold">Visualização</h2>
            </div>
            <div className="text-slate-400 text-xs font-mono bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
              {FORMAT_DATA[format].width} x {FORMAT_DATA[format].height} mm
            </div>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-2xl border border-slate-200 transition-all duration-300">
             <SignPreview format={format} model={model} productName={productName} nameUpperCase={nameUpperCase} description={description} descUpperCase={descUpperCase} price={price} unit={unit} />
          </div>
          <div className="fixed bottom-8 right-8 flex flex-col items-end space-y-4">
             {offers.length > 0 && (
                 <div className="bg-white px-4 py-2 rounded-full shadow-lg border border-green-100 flex items-center space-x-2 animate-bounce">
                    <CheckCircle2 size={16} className="text-green-500" />
                    <span className="text-xs font-bold text-slate-700">{offers.length} oferta(s) prontas para imprimir</span>
                 </div>
             )}
             <button onClick={handlePrint} className="bg-green-600 hover:bg-green-700 text-white flex items-center space-x-3 px-8 py-4 rounded-2xl shadow-xl shadow-green-500/20 transition-all transform hover:scale-105 active:scale-95 group">
                <Printer size={24} className="group-hover:rotate-12 transition-transform" />
                <span className="font-bold text-lg">Imprimir Lote ({offers.length})</span>
             </button>
          </div>
        </main>
      </div>
      <div className="hidden print-container print:block">
        <PrintSheet format={format} model={model} offers={offers} />
      </div>
    </div>
  );
};

export default Dashboard;
