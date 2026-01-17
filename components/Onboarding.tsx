
import React, { useState } from 'react';
import { UserPreferences } from '../types';
import { extractPreferences } from '../services/geminiService';

interface Props {
  onComplete: (prefs: UserPreferences) => void;
}

const Onboarding: React.FC<Props> = ({ onComplete }) => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    setLoading(true);
    try {
      const prefs = await extractPreferences(input);
      onComplete(prefs);
    } catch (err) {
      console.error(err);
      // Fallback
      onComplete({
        dietaryRestrictions: ['General'],
        dislikedIngredients: [],
        rawInput: input
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-xl w-full glass p-10 rounded-[3rem] text-center">
        <h1 className="text-5xl font-black mb-6 bg-gradient-to-r from-emerald-400 to-indigo-400 bg-clip-text text-transparent">FRIDGERAIDER</h1>
        <p className="text-slate-300 text-lg mb-8 leading-relaxed">
          Tell us about your culinary world. <br/>
          <span className="text-emerald-400 font-medium italic">"I'm vegan, allergic to peanuts, and love spicy food."</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your preferences here..."
            className="w-full bg-white/5 border border-white/10 rounded-3xl p-6 text-white h-40 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-lg"
          />
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed text-xl flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Analyzing Preferences...
              </>
            ) : "Enter the Kitchen"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Onboarding;
