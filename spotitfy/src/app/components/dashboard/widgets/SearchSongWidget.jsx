import { Disc, Search, ChevronDown, ChevronUp } from "lucide-react";
import SongCard from "./cards/SongCard";
import { useState } from "react";
import { getAccessToken } from "@/lib/auth";
import { toast } from "sonner";

function SearchSongWidget({
  className,
  searchSong,
  setSearchSong,
  playList,
  setPlayList,
}) {
  const [flagNote, setFlagNote] = useState(true); // Solo mostrar la nota la primera vez
  const [isOpen, setIsOpen] = useState(false); // Estado de desplegable

  const [songs, setSongs] = useState([]); // Lista de coincidencias de canciones

  // Buscar canciones en la API de Spotify
  const searchSongs = async (query) => {
    if (!query.trim()) return;

    try {
      const token = await getAccessToken();

      if (!token) {
        console.error("No hay token de acceso disponible");
        return;
      }

      const res = await fetch(
        `https://api.spotify.com/v1/search?q=${query}&type=track&limit=5`,
        {
          headers: {
            Authorization: `Bearer ${token}`, // Enviar token
          },
        }
      );

      const data = await res.json();

      // Solo actualiza si el campo sigue teniendo contenido
      if (searchSong.trim()) {
        setSongs(data.tracks?.items || []);
      }
    } catch (err) {
      console.error("Error al buscar canciones:", err);
      toast.error("Error al buscar artistas. Puede ser que tengas la sesion caducada.");
    }
  };

  // Función helper para verificar si una cancion está seleccionado
  const isSelected = (artist) => {
    return playList.some((a) => a.id === artist.id);
  };

  // Función para toggle (añadir/quitar) cancion
  const toggleSong = (track) => {
    if (isSelected(track)) {
      setPlayList(playList.filter((a) => a.id !== track.id));
    } else {
      const formattedTrack = {
        id: track.id,
        title: track.name,
        artist: track.artists.map((artist) => artist.name).join(", "),
        duration: track.duration_ms,
        duration_ms: track.duration_ms,
        traits: track.album.name || "Desconocido",
        isFavorite: false,
        uri: track.uri,
        album: track.album,
        artists: track.artists,
      };
      setPlayList([...playList, formattedTrack]);
    }
  };

  return (
    <div className={className}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-sm font-semibold text-emerald-400 uppercase tracking-wider hover:text-emerald-300 transition"
      >
        <span className="flex items-center gap-2 mb-2">
          <Disc size={16} /> Canciones
        </span>
        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      {isOpen && ( // Mostrar contenido si está abierto
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-zinc-500" size={18} />
            <input
              type="text"
              value={searchSong}
              onChange={(e) => {
                const value = e.target.value;
                setSearchSong(value);
                setFlagNote(false);
                if (value.trim()) {
                  searchSongs(value); // Pasa el valor directamente
                } else {
                  setSongs([]); // Limpia la lista si está vacío
                }
              }}
              placeholder="Buscar canción..."
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
            />
          </div>
          {
            // Muestra la NOTA si no hay canciones
            flagNote && (
              <p className="text-xs text-zinc-500 italic">
                NOTA: Las canciones que hagas click, lo meteras directamente a
                la playlist (o removerlas)
              </p>
            )
          }
          {
            // Muestra la lista de artistas buscados
            songs.length === 0 && (
              <p className="text-xs text-zinc-500 italic">
                No hay canciones para mostrar. Usa el buscador para encontrar
                artistas.
              </p>
            )
          }

          <div>
            {
              songs.map((song) => (
                <SongCard
                  key={song.id}
                  urlPhoto={song.album.images[0]?.url || ""}
                  nameSong={song.name}
                  nameArtist={song.artists
                    .map((artist) => artist.name)
                    .join(", ")}
                  className={
                    isSelected(song)
                      ? "bg-emerald-600 hover:bg-emerald-700 transition"
                      : "bg-zinc-800 hover:bg-zinc-700 transition"
                  }
                  onClick={() => toggleSong(song)}
                />
              ))
              /*
          
          <SongCard
          urlPhoto="https://i.pinimg.com/736x/fa/d5/e7/fad5e79954583ad50ccb3f16ee64f66d.jpg"
          nameSong="Deep Dark Fantasy"
          nameArtist="Emo Boy"
          />
          
          */
            }
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchSongWidget;
