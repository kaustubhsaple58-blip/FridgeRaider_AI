
import React, { useState, useEffect } from 'react';
import { AppTab, InventoryItem, UserPreferences } from './types';
import { Icons } from './constants';
import Fridge from './components/Fridge';
import Recipes from './components/Recipes';
import Planner from './components/Planner';
import Chat from './components/Chat';
import Onboarding from './components/Onboarding';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.FRIDGE);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);
  const [onboarded, setOnboarded] = useState(false);

  // Persistence logic (simulated user_data.json)
  useEffect(() => {
    const savedInventory = localStorage.getItem('fridgeraider_inventory');
    const savedPrefs = localStorage.getItem('fridgeraider_prefs');
    const savedOnboarded = localStorage.getItem('fridgeraider_onboarded');

    if (savedInventory) setInventory(JSON.parse(savedInventory));
    if (savedPrefs) setPreferences(JSON.parse(savedPrefs));
    if (savedOnboarded === 'true') setOnboarded(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('fridgeraider_inventory', JSON.stringify(inventory));
    localStorage.setItem('fridgeraider_prefs', JSON.stringify(preferences));
    localStorage.setItem('fridgeraider_onboarded', String(onboarded));
  }, [inventory, preferences, onboarded]);

  const handleAddInventory = (item: InventoryItem) => {
    setInventory(prev => [item, ...prev]);
  };

  const handleRemoveInventory = (id: string) => {
    setInventory(prev => prev.filter(i => i.id !== id));
  };

  if (!onboarded) {
    return <Onboarding onComplete={(prefs) => { setPreferences(prefs); setOnboarded(true); }} />;
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case AppTab.FRIDGE:
        return <Fridge inventory={inventory} onAdd={handleAddInventory} onRemove={handleRemoveInventory} />;
      case AppTab.RECIPES:
        return <Recipes inventory={inventory} preferences={preferences!} />;
      case AppTab.PLANNER:
        return <Planner inventory={inventory} preferences={preferences!} />;
      case AppTab.CHAT:
        return <Chat />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row p-4 md:p-8 gap-6">
      {/* Sidebar Navigation */}
      <nav className="glass w-full md:w-64 rounded-3xl p-4 flex flex-row md:flex-col gap-2 md:gap-4 overflow-x-auto md:overflow-visible shrink-0 sticky top-4 md:h-[calc(100vh-4rem)]">
        <div className="hidden md:flex flex-col mb-4 p-2">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent">FRIDGERAIDER</h1>
          <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Smart Inventory</p>
        </div>

        {Object.values(AppTab).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
              activeTab === tab 
                ? 'bg-emerald-500/20 text-emerald-400 shadow-lg shadow-emerald-500/10' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {tab === AppTab.FRIDGE && <Icons.Fridge />}
            {tab === AppTab.RECIPES && <Icons.Chef />}
            {tab === AppTab.PLANNER && <Icons.Calendar />}
            {tab === AppTab.CHAT && <Icons.Message />}
            <span className="font-medium">{tab}</span>
          </button>
        ))}

        <div className="mt-auto hidden md:block">
          <div className="p-4 glass-card rounded-2xl">
            <p className="text-xs text-slate-400 mb-2">My Profile</p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold">U</div>
              <div className="truncate">
                <p className="text-sm font-medium truncate">{preferences?.dietaryRestrictions[0] || 'Gourmet'}</p>
              </div>
            </div>
            <button 
              onClick={() => setOnboarded(false)}
              className="mt-3 text-[10px] text-slate-500 hover:text-white uppercase tracking-tighter w-full text-left"
            >
              Reset Preferences
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-5xl mx-auto overflow-y-auto">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          {renderTabContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
