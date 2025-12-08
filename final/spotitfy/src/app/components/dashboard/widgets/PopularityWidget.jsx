import { TrendingUp } from 'lucide-react';

function PopularityWidget({ popularityScore, setPopularityScore, currentPopColor, currentPopLabel }) {
  return (
    <div className="space-y-3 mb-4 bg-gray-700 p-4 rounded">

            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2 text-sm font-semibold text-emerald-400 uppercase tracking-wider">
                <TrendingUp size={16} /> Popularidad
              </label>
              <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded bg-zinc-800 ${currentPopColor}`}>
                {currentPopLabel}
              </span>
            </div>
            <div className="bg-zinc-800 p-4 rounded-lg border border-zinc-700/50">
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={popularityScore}
                onChange={(e) => setPopularityScore(parseInt(e.target.value))}
                className={`w-full h-2 bg-zinc-600 rounded-lg appearance-none cursor-pointer 
                  
                `}
              />
              <div className="flex justify-between text-[10px] text-zinc-500 mt-2 font-medium uppercase tracking-wide">
                <span className="text-purple-400/70">Underground</span>
                <span className="text-blue-400/70">Popular</span>
                <span className="text-emerald-400/70">Mainstream</span>
              </div>
            </div>

    </div>
  );
}

export default PopularityWidget;