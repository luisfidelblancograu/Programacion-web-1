import { Clock, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

function DecadeWidget({ className, decades, decadeValue, setDecadeValue }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={className}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-sm font-semibold text-emerald-400 uppercase tracking-wider hover:text-emerald-300 transition"
      >
        <span className="flex items-center gap-2">
          <Clock size={16} /> Décadas
        </span>
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      {isOpen && ( // Mostrar contenido si está abierto
        <div className="space-y-3 mt-3">
          <div className="flex flex-wrap gap-2">
            {decades.map((d) => (
              <button
                key={d}
                onClick={() => setDecadeValue(d === decadeValue ? null : d)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  decadeValue === d
                    ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                    : "bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-500"
                } `}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default DecadeWidget;
