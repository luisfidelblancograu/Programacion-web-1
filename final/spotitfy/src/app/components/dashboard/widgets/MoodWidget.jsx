import { Sparkles } from 'lucide-react';

function MoodWidget({energyLevel, setEnergyLevel}) {
  return (
    <div className="space-y-3 mb-4 bg-gray-700 p-4 rounded">
            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2 text-sm font-semibold text-emerald-400 uppercase tracking-wider">
                <Sparkles size={16} /> Energía
              </label>
              <span className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded">
                  {energyLevel}%
              </span>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg">
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={energyLevel}
                onChange={(e) => setEnergyLevel(parseInt(e.target.value))}
                className="w-full h-2 bg-zinc-600 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-zinc-500 mt-2 font-medium uppercase">
                <span>Chill</span>
                <span>Neutral</span>
                <span>Party</span>
              </div>
            </div>

    </div>
  );
}

export default MoodWidget;