import { Clock } from "lucide-react";

function DecadeWidget({decades, decadeValue, setDecadeValue}) {
  return (
    <div className="bg-gray-700 p-4 rounded-lg mt-4 mb-4">
      <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-emerald-400 uppercase tracking-wider">
              <Clock size={16} /> Décadas
            </label>
            <div className="flex flex-wrap gap-2">
              {decades.map(d => (
                <button 
                  key={d}
                  onClick={() => setDecadeValue(d === decadeValue ? null : d)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    decadeValue === d 
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                    : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-500'
                  } ` }
                >
                  {d}
                </button>
              ))}
            </div>
    </div>
    </div>
  );
} 

export default DecadeWidget;