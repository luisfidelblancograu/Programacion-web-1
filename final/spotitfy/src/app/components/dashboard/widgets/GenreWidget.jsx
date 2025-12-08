import { Layers } from 'lucide-react'

function GenreWidget({genres, selectedGenres, toggleGenre}) {
  return (
    <div className="mb-4 bg-gray-700 p-4 rounded">
      <div className="space-y-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-emerald-400 uppercase tracking-wider">
              <Layers size={16} /> Géneros (Multiselección)
            </label>
            <div className="flex flex-wrap gap-2">
              {genres.map(g => (
                <button 
                  key={g}
                  onClick={ () => toggleGenre(g)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all cursor-pointer ${
                    selectedGenres.includes(g)
                    ? 'bg-emerald-500 text-black border-emerald-500 font-bold' 
                    : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
    </div>
  );
} 

export default GenreWidget;