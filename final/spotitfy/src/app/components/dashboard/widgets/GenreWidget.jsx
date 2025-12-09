import { Layers, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

function GenreWidget({ genres, selectedGenres, toggleGenre }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4 bg-gray-700 p-4 rounded">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-sm font-semibold text-emerald-400 uppercase tracking-wider hover:text-emerald-300 transition"
      >
        <span className="flex items-center gap-2">
          <Layers size={16} /> Géneros (Multiselección)
        </span>
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      {isOpen && (
        <div className="space-y-3 mt-3">
          <div className="flex flex-wrap gap-2">
            {genres.map((g) => (
              <button
                key={g}
                onClick={() => toggleGenre(g)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all cursor-pointer ${
                  selectedGenres.includes(g)
                    ? "bg-emerald-500 text-black border-emerald-500 font-bold"
                    : "bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default GenreWidget;
