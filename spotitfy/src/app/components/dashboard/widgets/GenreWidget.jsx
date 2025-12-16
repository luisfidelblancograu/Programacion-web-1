import { Layers, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

function GenreWidget({ className, genres, selectedGenres, toggleGenre }) {
  const [isOpen, setIsOpen] = useState(false);
  const [openCategories, setOpenCategories] = useState({});


  // Función para abrir/cerrar una categoria
  const toggleCategory = (category) => {
    setOpenCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  return (
    <div className={className}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-sm font-semibold text-emerald-400 uppercase tracking-wider hover:text-emerald-300 transition"
      >
        <span className="flex items-center gap-2">
          <Layers size={16} /> Géneros
        </span>
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      {isOpen && ( // Mostrar contenido si está abierto
        <div className="space-y-2 mt-3 max-h-96 overflow-y-auto">
          {Object.entries(genres).map(([category, subgenres]) => (
            <div key={category} className="bg-gray-800 rounded-md">
              <button
                onClick={() => toggleCategory(category)}
                className="w-full flex items-center justify-between p-2 text-left hover:bg-gray-750 transition rounded-md"
              >
                <span className="text-sm font-medium text-zinc-200">
                  {category}
                </span>
                {openCategories[category] ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </button>

              {openCategories[category] && (
                <div className="px-2 pb-2 flex flex-wrap gap-1.5">
                  {subgenres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => toggleGenre(genre)}
                      className={`px-2 py-1 rounded text-xs font-medium border transition-all cursor-pointer ${
                        selectedGenres.includes(genre)
                          ? "bg-emerald-500 text-black border-emerald-500 font-bold"
                          : "bg-zinc-700 border-zinc-600 text-zinc-300 hover:border-zinc-400 hover:text-zinc-100"
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GenreWidget;
