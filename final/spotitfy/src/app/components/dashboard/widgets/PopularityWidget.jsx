import { TrendingUp, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

function PopularityWidget({
  className,
  popularityScore,
  setPopularityScore,
  currentPopColor,
  currentPopLabel,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={className}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-sm font-semibold text-emerald-400 uppercase tracking-wider hover:text-emerald-300 transition"
      >
        <span className="flex items-center gap-2">
          <TrendingUp size={16} /> Popularidad
        </span>
        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-bold font-mono px-2 py-0.5 rounded bg-zinc-800 ${currentPopColor}`}
          >
            {currentPopLabel}
          </span>
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </div>
      </button>

      {isOpen && ( // Mostrar contenido si está abierto
        <div className="mt-3">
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
      )}
    </div>
  );
}

export default PopularityWidget;
