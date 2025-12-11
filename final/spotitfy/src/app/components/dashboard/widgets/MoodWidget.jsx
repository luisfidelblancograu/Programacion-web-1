import { Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

function MoodWidget({ className, energyLevel, setEnergyLevel }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={className}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-sm font-semibold text-emerald-400 uppercase tracking-wider hover:text-emerald-300 transition"
      >
        <span className="flex items-center gap-2">
          <Sparkles size={16} /> Energía
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded">
            {energyLevel}%
          </span>
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      {isOpen && ( // Mostrar contenido si está abierto
        <div className="mt-3">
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
      )}
    </div>
  );
}

export default MoodWidget;
