import {
  Clock,
  BarChart2,
  Disc,
  Play,
  Plus,
  Save,
  RefreshCw,
  Trash2,
  Music,
  Heart,
  X,
} from "lucide-react";
import React from "react";
import { useState } from "react";
import { toast } from "sonner";

function PlayListDisplay({
  className,
  playList,
  setPlayList,
  currentPopColor,
  currentPopLabel,
  handleGenerate,
  handleAddMore,
  handleClearPrefs,
  playlistTitle,
  setPlaylistTitle,
}) {
  // Calculate total duration of the playList
  const totalDurationMs = playList.reduce(
    (total, track) => total + track.duration_ms,
    0
  );
  const totalMinutes = Math.floor(totalDurationMs / 60000);
  const totalSeconds = Math.floor((totalDurationMs % 60000) / 1000);
  const totalDurationStr = `${totalMinutes} min ${
    totalSeconds < 10 ? "0" : ""
  }${totalSeconds} sec`;

  const [isGenerating, setIsGenerating] = useState(false);

  // Formatear duración de ms a mm:ss
  const formatTime = (durationMs) => {
    const minutes = Math.floor(durationMs / 60000);
    const seconds = Math.floor((durationMs % 60000) / 1000);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const toggleFavorite = (id) => {
    setPlayList(
      playList.map((song) =>
        song.id === id ? { ...song, isFavorite: !song.isFavorite } : song
      )
    );
  };

  const deleteSong = (id) => {
    setPlayList(playList.filter((song) => song.id !== id));
  };

  return (
    <div className={`bg-gray-900 text-white p-4 ${className || ""}`}>
      {/* Top Info Bar */}
      <div className="bg-gradient-to-b from-zinc-800/50 to-transparent p-8 pb-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              value={playlistTitle}
              onChange={(e) => setPlaylistTitle(e.target.value)}
              className="text-4xl font-bold text-white mb-2 bg-transparent border-b-2 border-transparent hover:border-zinc-600 focus:border-emerald-500 focus:outline-none transition-colors w-full max-w-md"
              placeholder="Nombre de la playlist"
            />
            <div className="flex items-center gap-4 text-sm text-zinc-400">
              <div className="flex items-center gap-1.5">
                <Clock size={16} />
                <span>{totalDurationStr}</span>
              </div>
              <div className="w-1 h-1 bg-zinc-600 rounded-full"></div>
              <div className="flex items-center gap-1.5">
                <BarChart2 size={16} />
                <span className={currentPopColor}>Pop: {currentPopLabel}</span>
              </div>
              <div className="w-1 h-1 bg-zinc-600 rounded-full"></div>
              <div className="flex items-center gap-1.5">
                <Disc size={16} />
                <span>{playList.length} canciones</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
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
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-6 pb-20 custom-scrollbar">
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider border-b border-zinc-800 pb-2 mb-4 px-2">
          <div className="col-span-1 text-center">#</div>
          <div className="col-span-6 md:col-span-4 lg:col-span-5">Título</div>
          <div className="col-span-3 hidden md:block md:col-span-3">
            Características
          </div>
          <div className="col-span-2 text-right">Duración</div>
          <div className="col-span-3 md:col-span-2 lg:col-span-1 text-right">
            Acciones
          </div>
        </div>

        {playList.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-zinc-500">
            <Music size={48} className="mb-4 opacity-20" />
            <p>Tu playlist está vacía.</p>
            <p className="text-sm">{`Configura los filtros a la izquierda y pulsa "Generar".`}</p>
          </div>
        ) : (
          <div className="space-y-1">
            {playList.map((song, idx) => (
              <div
                key={song.id}
                className="group grid grid-cols-12 gap-4 items-center p-2 rounded-lg hover:bg-zinc-800/50 transition-colors"
              >
                {/* Number / Play Icon on Hover */}
                <div className="col-span-1 text-center text-zinc-400 text-sm font-mono relative">
                  <span className="group-hover:hidden">{idx + 1}</span>
                  <Play
                    size={12}
                    className="hidden group-hover:block mx-auto text-emerald-400 fill-current"
                  />
                </div>

                {/* Title & Artist */}
                <div className="col-span-6 md:col-span-4 lg:col-span-5">
                  <h3
                    className={`font-medium text-sm truncate ${
                      song.isFavorite ? "text-emerald-400" : "text-white"
                    }`}
                  >
                    {song.title}
                  </h3>
                  <p className="text-xs text-zinc-400 truncate group-hover:text-zinc-300">
                    {song.artist}
                  </p>
                </div>

                {/* Traits (Desktop only) */}
                <div className="col-span-3 hidden md:block md:col-span-3">
                  <span className="text-xs px-2 py-1 bg-zinc-800 rounded-md text-zinc-400 border border-zinc-700/50">
                    {song.traits}
                  </span>
                </div>

                {/* Duration */}
                <div className="col-span-2 text-right text-xs text-zinc-500 font-mono">
                  {formatTime(song.duration)}
                </div>

                {/* Actions */}
                <div className="col-span-3 md:col-span-2 lg:col-span-1 flex items-center justify-end gap-2 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => toggleFavorite(song.id)}
                    className={`hover:scale-110 transition-transform ${
                      song.isFavorite
                        ? "text-emerald-500 fill-current"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    <Heart
                      size={16}
                      fill={song.isFavorite ? "currentColor" : "none"}
                    />
                  </button>
                  <button
                    onClick={() => deleteSong(song.id)}
                    className="text-zinc-400 hover:text-red-400 hover:scale-110 transition-transform"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default PlayListDisplay;
