import { Disc, Search } from "lucide-react";
import SongCard from "./cards/SongCard";
import { useState } from "react";

function SearchSongWidget({searchSong, setSearchSong}) {

  const [flagNote, setFlagNote] = useState(true);

  return (
    <div className="bg-gray-700 p-4 rounded-lg">
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-emerald-400 uppercase tracking-wider">
          <Disc size={16} /> Canciones Semilla
        </label>
        
        <div className="relative">
          <Search className="absolute left-3 top-3 text-zinc-500" size={18} />
          <input 
            type="text" 
            value={searchSong}
            onChange={(e) => {
              setSearchSong(e.target.value);
              setFlagNote(false);
            }}
            placeholder="Buscar canción..." 
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
          />
        </div>
        {// Muestra la NOTA si no hay canciones
          flagNote && (
            <p className="text-xs text-zinc-500 italic">NOTA: Las canciones que hagas click, lo meteras directamente a la playlist (o removerlas)</p>
          )
        }
      </div>

      <div>
        
        <SongCard
          urlPhoto="https://i.pinimg.com/736x/fa/d5/e7/fad5e79954583ad50ccb3f16ee64f66d.jpg"
          nameSong="Deep Dark Fantasy"
          nameArtist="Emo Boy"
        />
        <SongCard />
        
      </div>


    </div>
  );
}

export default SearchSongWidget;