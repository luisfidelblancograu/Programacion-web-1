import { Play, Plus, RefreshCw, Save, Trash2, Star } from "lucide-react";

function ActionButtons({
  handleAddMore,
  handleClearPrefs,
  handleGenerate,
  setIsGenerating,
  isGenerating,
  handleSavePlayList,
  handleToggleListView,
  showFavorites,
  favoritesCount,
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => {
          setIsGenerating(true);
          handleGenerate().finally(() => setIsGenerating(false));
        }}
        className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-2.5 px-5 rounded-full flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all active:scale-95"
      >
        {isGenerating ? (
          <RefreshCw className="animate-spin" size={18} />
        ) : (
          <Play size={18} fill="currentColor" />
        )}
        Generar
      </button>
      <button
        onClick={() => {
          setIsGenerating(true);
          handleAddMore().finally(() => setIsGenerating(false));
        }}
        className="bg-zinc-800 hover:bg-zinc-700 text-white font-medium py-2.5 px-4 rounded-full flex items-center gap-2 border border-zinc-700 transition-all"
      >
        <Plus size={18} /> Añadir Más
      </button>

      <button
        className={`p-2.5 rounded-full border transition-all relative ${
          showFavorites
            ? "bg-emerald-500 text-black border-emerald-400"
            : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border-zinc-700"
        }`}
        title={`${
          showFavorites ? "Ver Playlist" : "Ver Favoritos"
        } (${favoritesCount})`}
        onClick={handleToggleListView}
      >
        <Star size={18} fill={showFavorites ? "currentColor" : "none"} />
        {favoritesCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-emerald-500 text-black text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
            {favoritesCount}
          </span>
        )}
      </button>

      <button
        onClick={handleSavePlayList}
        className="p-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-full text-zinc-300 border border-zinc-700 transition-all"
        title="Guardar"
      >
        <Save size={18} />
      </button>
      <button
        onClick={handleClearPrefs}
        className="p-2.5 bg-zinc-800 hover:bg-red-900/50 hover:text-red-400 rounded-full text-zinc-300 border border-zinc-700 transition-all"
        title="Limpiar Filtros"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}

export default ActionButtons;
