
import React, { useState } from 'react';
import { InventoryItem } from '../types';
import { CATEGORIES, Icons } from '../constants';

interface Props {
  inventory: InventoryItem[];
  onAdd: (item: InventoryItem) => void;
  onRemove: (id: string) => void;
}

const Fridge: React.FC<Props> = ({ inventory, onAdd, onRemove }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [expiry, setExpiry] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !expiry) return;

    onAdd({
      id: crypto.randomUUID(),
      name,
      category,
      expiryDate: expiry
    });

    setName('');
    setExpiry('');
  };

  const getExpiryStatus = (date: string) => {
    const today = new Date();
    const expiryDate = new Date(date);
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'text-slate-500 italic';
    if (diffDays < 3) return 'text-red-400 font-bold';
    if (diffDays < 7) return 'text-orange-400 font-semibold';
    return 'text-emerald-400';
  };

  const getStatusDot = (date: string) => {
    const today = new Date();
    const expiryDate = new Date(date);
    const diffTime = expiryDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'bg-slate-700';
    if (diffDays < 3) return 'bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]';
    if (diffDays < 7) return 'bg-orange-500';
    return 'bg-emerald-500';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">My Fridge</h2>
          <p className="text-slate-400">Manage your current ingredients</p>
        </div>
        <div className="text-right">
          <span className="text-4xl font-black text-emerald-500">{inventory.length}</span>
          <p className="text-xs uppercase tracking-widest text-slate-500">Items Stored</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass p-6 rounded-3xl flex flex-col lg:flex-row gap-4 items-end">
        <div className="flex-1 w-full space-y-2">
          <label className="text-xs uppercase font-bold text-slate-500 ml-1">Item Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Avocado"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
        <div className="w-full lg:w-48 space-y-2">
          <label className="text-xs uppercase font-bold text-slate-500 ml-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 appearance-none"
          >
            {CATEGORIES.map(c => <option key={c} value={c} className="bg-slate-800">{c}</option>)}
          </select>
        </div>
        <div className="w-full lg:w-48 space-y-2">
          <label className="text-xs uppercase font-bold text-slate-500 ml-1">Expiry Date</label>
          <input
            type="date"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
          />
        </div>
        <button
          type="submit"
          className="w-full lg:w-auto bg-emerald-500 hover:bg-emerald-400 text-white p-4 rounded-xl shadow-lg shadow-emerald-500/20 transition-all"
        >
          <Icons.Plus />
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {inventory.length === 0 ? (
          <div className="col-span-full py-20 text-center glass rounded-3xl">
            <div className="bg-slate-800/50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icons.Fridge />
            </div>
            <p className="text-slate-400 text-lg">Your fridge is empty. Time to go shopping!</p>
          </div>
        ) : (
          inventory.map((item) => (
            <div key={item.id} className="glass-card p-5 rounded-2xl flex justify-between items-center group">
              <div className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full ${getStatusDot(item.expiryDate)}`} />
                <div>
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <div className="flex gap-2 items-center">
                    <span className="text-[10px] uppercase bg-white/5 px-2 py-0.5 rounded-full text-slate-400">{item.category}</span>
                    <span className={`text-xs ${getExpiryStatus(item.expiryDate)}`}>
                      Expires: {new Date(item.expiryDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => onRemove(item.id)}
                className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-colors md:opacity-0 md:group-hover:opacity-100"
              >
                <Icons.Trash />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Fridge;
