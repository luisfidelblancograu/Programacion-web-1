import { Mic2, Search } from 'lucide-react'
import ArtistCard from './cards/ArtistCard';
import SelectedArtist from './selected/SelectedArtist';
import { getAccessToken } from '@/lib/auth';

import { useState } from 'react';

function ArtistWidget({ searchArtist, setSearchArtist, selectedArtist, setSelectedArtist }) {

  const [artists, setArtists] = useState([]); // Lista de coincidencias de artistas

  // Buscar artistas en la API de Spotify
  const searchArtists = async (e) => {
    if (!searchArtist.trim()) return;

    try {

      const token = await getAccessToken();

      if (!token) {
        console.error("No hay token de acceso disponible");
        return;
      }
        
      const res = await fetch(
        `https://api.spotify.com/v1/search?q=${searchArtist}&type=artist&limit=5`,
        {
          headers: {
            'Authorization': `Bearer ${token}`, // Enviar token
          }
        }
      );

      const data = await res.json();

      setArtists(data.artists?.items || []); // Actualizo las series con los resultados dados

    } catch (err) {
      console.error("Error al buscar artistas:", err);
    }
  };

  // ✅ Función helper para verificar si un artista está seleccionado
  const isSelected = (artist) => {
    return selectedArtist.some(a => a.id === artist.id);
  };

  // ✅ Función para toggle (añadir/quitar) artista
  const toggleArtist = (artist) => {
    if (isSelected(artist)) {
      setSelectedArtist(selectedArtist.filter(a => a.id !== artist.id));
    } else {
      setSelectedArtist([...selectedArtist, artist]);
    }
  };


  return (
    <div className="space-y-3 mb-4 bg-gray-700 p-4 rounded">
      <label className="flex items-center gap-2 text-sm font-semibold text-emerald-400 uppercase tracking-wider">
        <Mic2 size={16} /> Artistas
      </label>
      <div className="relative">
        <Search className="absolute left-3 top-3 text-zinc-500" size={18} />
          <input 
            type="text" 
            value={searchArtist}
            onChange={(e) => {
                setSearchArtist(e.target.value)
                setArtists([]); // Limpia la lista de artistas al cambiar el texto
                searchArtists(); // Llama a la función de búsqueda al cambiar el texto
              }
            }
            placeholder="Buscar artista..." 
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:ring-1 focus:ring-emerald-500 focus:outline-none transition-all"
          />
      </div>

      <div className='flex flex-wrap gap-2 items-center'>
        {
          // Muestra la lista de artistas seleccionados
          selectedArtist.length !== 0 && (
            <span>Seleccionados: </span>
          )
        }
        {
          selectedArtist.map(artist => (
          <SelectedArtist 
            key={artist.id}
            urlPhoto={artist.images[0]?.url || "https://pixsector.com/cache/517d8be6/av5c8336583e291842624.png"}
            nameArtist={artist.name}
            onClick={() => toggleArtist(artist)}
          />
        ))
        }
      </div>

      <div>
        {
          // Muestra la lista de artistas buscados
          artists.length === 0 && (
            <p className="text-xs text-zinc-500 italic">No hay artistas para mostrar. Usa el buscador para encontrar artistas.</p>
          )
        }
        {
          artists.map(artist => (
            <ArtistCard
              key={artist.id}
              urlPhoto={artist.images[0]?.url || "https://pixsector.com/cache/517d8be6/av5c8336583e291842624.png"}
              nameArtist={artist.name}
              genreArtist={artist.genres[0] || "Desconocido"}
              className={(isSelected(artist)) ? "bg-emerald-600 hover:bg-emerald-700 transition" : "bg-zinc-800 hover:bg-zinc-700 transition"}
              onClick={() => toggleArtist(artist)}
              
            />
          ))
          /* 
          <ArtistCard
          urlPhoto="https://i.pinimg.com/736x/fa/d5/e7/fad5e79954583ad50ccb3f16ee64f66d.jpg"
          nameArtist="Emo Boy"
          genreArtist="Techno"
        />
          
          */
        }
        
        
        
      </div>
    </div>
  );
}

export default ArtistWidget;