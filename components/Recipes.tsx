
import React, { useState, useEffect } from 'react';
import { InventoryItem, UserPreferences, Recipe } from '../types';
import { generateRecipes } from '../services/geminiService';
import { Icons } from '../constants';

interface Props {
  inventory: InventoryItem[];
  preferences: UserPreferences;
}

const Recipes: React.FC<Props> = ({ inventory, preferences }) => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);

  const loadRecipes = async () => {
    if (inventory.length === 0) return;
    setLoading(true);
    try {
      const data = await generateRecipes(inventory, preferences);
      setRecipes(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecipes();
  }, []);

  if (inventory.length === 0) {
    return (
      <div className="glass p-12 rounded-[2rem] text-center">
        <h2 className="text-3xl font-bold mb-4">No Ingredients</h2>
        <p className="text-slate-400">Add some items to your fridge first to get recipe suggestions.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">Smart Recipes</h2>
          <p className="text-slate-400">Strictly tailored to your inventory and dietary needs</p>
        </div>
        <button 
          onClick={loadRecipes} 
          disabled={loading}
          className="bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl text-sm font-medium border border-white/10 transition-all flex items-center gap-2"
        >
          {loading ? 'Thinking...' : 'Refresh Suggestions'}
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="glass p-6 h-96 rounded-3xl animate-pulse space-y-4">
              <div className="h-6 bg-white/10 rounded-full w-3/4"></div>
              <div className="h-4 bg-white/5 rounded-full w-1/2"></div>
              <div className="space-y-2">
                <div className="h-3 bg-white/5 rounded-full"></div>
                <div className="h-3 bg-white/5 rounded-full"></div>
                <div className="h-3 bg-white/5 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe, idx) => (
            <div key={idx} className="glass-card overflow-hidden rounded-[2rem] flex flex-col h-full">
              <div className="p-6 flex-1 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold leading-tight">{recipe.title}</h3>
                </div>
                
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">Ingredients</p>
                  <ul className="text-sm text-slate-300 space-y-1">
                    {recipe.ingredients.map((ing, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-emerald-500">•</span>
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-indigo-400">Instructions</p>
                  <ol className="text-sm text-slate-300 space-y-2">
                    {recipe.instructions.map((step, i) => (
                      <li key={i} className="flex gap-2 leading-relaxed">
                        <span className="text-indigo-400 font-bold">{i+1}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              
              <div className="p-4 bg-white/5 border-t border-white/5 mt-auto">
                <p className="text-[10px] uppercase font-bold text-slate-500 mb-2">Uses items from fridge:</p>
                <div className="flex flex-wrap gap-1">
                  {recipe.inventoryMatch.map((match, i) => (
                    <span key={i} className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">
                      {match}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Recipes;
