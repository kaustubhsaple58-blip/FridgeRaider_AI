
import React, { useState, useEffect } from 'react';
import { InventoryItem, UserPreferences, DayPlan } from '../types';
import { generateMealPlan } from '../services/geminiService';

interface Props {
  inventory: InventoryItem[];
  preferences: UserPreferences;
}

const Planner: React.FC<Props> = ({ inventory, preferences }) => {
  const [plans, setPlans] = useState<DayPlan[]>([]);
  const [loading, setLoading] = useState(false);

  const loadPlan = async () => {
    if (inventory.length === 0) return;
    setLoading(true);
    try {
      const data = await generateMealPlan(inventory, preferences);
      setPlans(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPlan();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold">3-Day Meal Planner</h2>
          <p className="text-slate-400">Your roadmap to zero-waste cooking</p>
        </div>
        <button 
          onClick={loadPlan}
          disabled={loading || inventory.length === 0}
          className="bg-emerald-500 hover:bg-emerald-400 text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-emerald-500/20 disabled:opacity-50"
        >
          {loading ? 'Generating...' : 'Regenerate Plan'}
        </button>
      </div>

      {loading ? (
        <div className="space-y-8 animate-pulse">
          {[1, 2].map(i => (
            <div key={i} className="glass p-8 rounded-[3rem] h-64 bg-white/5"></div>
          ))}
        </div>
      ) : (
        <div className="space-y-12">
          {plans.map((day) => (
            <div key={day.day} className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-500 flex items-center justify-center font-bold text-xl shadow-lg shadow-indigo-500/20">
                  {day.day}
                </div>
                <h3 className="text-2xl font-bold">Day {day.day} Plan</h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {[
                  { type: 'Breakfast', meal: day.breakfast },
                  { type: 'Lunch', meal: day.lunch },
                  { type: 'Dinner', meal: day.dinner }
                ].map(({ type, meal }) => (
                  <div key={type} className="glass p-6 rounded-[2rem] flex flex-col h-full">
                    <span className="text-[10px] uppercase font-black text-emerald-400 mb-2 tracking-[0.2em]">{type}</span>
                    <h4 className="text-xl font-bold mb-4 leading-tight">{meal.title}</h4>
                    
                    <div className="space-y-4 flex-1">
                      <div className="space-y-1">
                        <p className="text-[10px] uppercase font-bold text-slate-500">Steps</p>
                        <ol className="text-xs text-slate-300 space-y-2">
                          {meal.instructions.slice(0, 5).map((step, i) => (
                            <li key={i} className="flex gap-2">
                              <span className="text-indigo-400 font-bold">{i+1}</span>
                              {step}
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Planner;
