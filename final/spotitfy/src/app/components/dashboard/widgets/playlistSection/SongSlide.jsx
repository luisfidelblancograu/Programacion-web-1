import { Heart, Play, X } from "lucide-react";

function SongSlide({idx, song, formatTime, toggleFavorite, deleteSong}) {

  return (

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

  );

}

export default SongSlide;