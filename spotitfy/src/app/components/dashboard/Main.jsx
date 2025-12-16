"use client";

import React from "react";
import PlayListDisplay from "./PlayListDisplay";
import TrackCard from "./TrackCard";
import { useState } from "react";
import { getAccessToken } from "@/lib/auth";
import { toast } from "sonner";

function Main({ className }) {

  // State for widgets -- TRACKCARD

  const [decade, setDecade] = useState(null); // Decada seleccionada
  const [selectedGenres, setSelectedGenres] = useState([]); // Generos seleccionados
  const [energyLevel, setEnergyLevel] = useState(50); // Slider nivel de energia
  const [popularityScore, setPopularityScore] = useState(70); // Slider popularidad
  const [selectedArtist, setSelectedArtist] = useState([]); // Artistas seleccionados

  const [searchArtist, setSearchArtist] = useState(""); // Buscador de artistas (Campo)
  const [searchSong, setSearchSong] = useState(""); // Buscador de canciones (Campo)

  // Seleccion <-> Deseleccion genero
  const toggleGenre = (genre) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  // Popularidad etiquetas getter
  const getPopularityLabel = (val) => {
    if (val >= 80) return "Mainstream";
    if (val >= 50) return "Popular";
    return "Underground";
  };

  // Popularidad colores getter
  const getPopularityColor = (val) => {
    if (val >= 80) return "text-emerald-400";
    if (val >= 50) return "text-blue-400";
    return "text-purple-400";
  };

  const currentPopLabel = getPopularityLabel(popularityScore); 
  const currentPopColor = getPopularityColor(popularityScore);


  // State for widgets -- PLAYLIST

  const [playlist, setPlaylist] = useState([]);
  const [playlistTitle, setPlaylistTitle] = useState("Mi Playlist");

  // Limpiar preferencias 
  const handleClearPrefs = () => {
    setDecade(null);
    setSearchArtist("");
    setSearchSong("");
    setSelectedArtist([]);
    setSelectedGenres([]);
    setEnergyLevel(50);
    setPopularityScore(70);
  };

  // Construir query de búsqueda con todos los filtros ya obtenidos anteriormente
  const buildSearchQuery = () => {
    const queryParts = [];

    // Artista
    if (selectedArtist?.length > 0) {
      const randomArtist =
        selectedArtist[Math.floor(Math.random() * selectedArtist.length)];
      queryParts.push(`artist:${randomArtist.name}`);
    }

    // Género
    if (selectedGenres?.length > 0) {
      const randomGenre =
        selectedGenres[Math.floor(Math.random() * selectedGenres.length)];
      queryParts.push(`genre:${randomGenre}`);
    }

    // Década
    if (decade) {
      const yearPrefix = decade.substring(0, 2);
      const century = ["00s", "10s", "20s"].includes(decade) ? "20" : "19";
      const startYear = `${century}${yearPrefix}0`;
      const endYear = `${century}${yearPrefix}9`;
      queryParts.push(`year:${startYear}-${endYear}`);
    }

    // Fallback si no hay filtros
    if (queryParts.length === 0) {
      const randomTerms = [
        "love",
        "life",
        "dance",
        "night",
        "dream",
        "fire",
        "heart",
        "star",
        "moon",
        "sun",
      ];
      const randomTerm =
        randomTerms[Math.floor(Math.random() * randomTerms.length)]; // Elegir término aleatorio basado en truncamientos para abajo
      queryParts.push(randomTerm);
    }

    return queryParts.join(" ");
  };

  // Buscar canciones en Spotify por API
  const searchSpotifyTracks = async (query, token) => {
    const response = await fetch(
      `https://api.spotify.com/v1/search?q=${query}&type=track&limit=50`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    const data = await response.json();
    return data.tracks?.items || [];
  };

  // Filtrar por popularidad
  const filterByPopularity = (tracks) => {
    const filtered = tracks.filter(
      (track) => Math.abs(track.popularity - popularityScore) <= 20
    );
    return filtered.length > 0 ? filtered : tracks;
  };

  // Obtener etiqueta de energía basada en el nivel seleccionado
  // ! NOTA: La API tenia un endpoint de búsqueda por energía (deprecated se quedo), así que se asigna la etiqueta basada en el slider
  const getEnergyLabel = () => {
    if (energyLevel >= 80) return "Alta Energía";
    if (energyLevel >= 50) return "Media Energía";
    return "Baja Energía";
  };

  // Crear objeto de canción
  const createSongObject = (track) => {
    const popLabel = getPopularityLabel(track.popularity);
    const energyLabel = getEnergyLabel();

    return {
      id: track.id,
      title: track.name,
      name: track.name,
      artist: track.artists[0]?.name || "Unknown Artist",
      album: track.album?.name || "Unknown Album",
      image: track.album?.images[0]?.url || "",
      duration: track.duration_ms,
      duration_ms: track.duration_ms,
      popularity: track.popularity,
      uri: track.uri,
      previewUrl: track.preview_url,
      isFavorite: false,
      traits: `${energyLabel} • ${popLabel}`,
    };
  };

  // Función principal que genera una cancion aleatoria basada en los filtros
  const generateRandomSong = async () => {
    try {
      const query = buildSearchQuery();
      const token = getAccessToken();

      const tracks = await searchSpotifyTracks(query, token);
      if (tracks.length === 0) toast.error("Error al generar una cancion aleatoria.");

      const popularityFiltered = filterByPopularity(tracks);

      const randomTrack =
        popularityFiltered[
          Math.floor(Math.random() * popularityFiltered.length)
        ];

      return createSongObject(randomTrack);
    } catch (error) {
      console.error("Error al generar una cancion aleatoria:", error);
      toast.error("Error al generar una cancion aleatoria.");
      return null;
    }
  };

   // Generar playlist completa (Generar 10 canciones max con 50 tries para obtener canciones unicas siguiendo un concepto de set)
  const handleGenerate = async () => {
    try {
      const songs = [];
      const songIds = new Set();
      let attempts = 0;
      const maxAttempts = 50; // Máximo de intentos totales

      while (songs.length < 10 && attempts < maxAttempts) {
        const song = await generateRandomSong();
        attempts++;

        if (song && !songIds.has(song.id)) {
          songs.push(song);
          songIds.add(song.id);
        }
      }

      setPlaylist(songs);
      if (songs.length === 0) {
        toast.error("No se pudieron generar canciones con los filtros seleccionados. Intenta con otros filtros.");
      }
      else {
        toast.success("Playlist generada con exito!");
      }
    } catch (error) {
      console.error("Error generating playlist:", error);
      toast.error("Error generating playlist. Please try again.");
    }
  };

  // Añadir una cancion adicional a la playlist
  const handleAddMore = async () => {
    const existingIds = new Set(playlist.map((song) => song.id));
    let attempts = 0;
    const maxAttempts = 10;

    while (attempts < maxAttempts) {
      const newSong = await generateRandomSong();
      if (newSong && !existingIds.has(newSong.id)) {
        setPlaylist([...playlist, newSong]);
        break;
      }
      attempts++;
    }
  };

  // Guardar playlist en la cuenta de Spotify del usuario que haya iniciado sesion
  const handleSavePlayList = async () => {
    if (playlist.length === 0) {
      toast.error("No hay canciones en la playlist para guardar");
      return;
    }

    try {
      const token = getAccessToken();

      // 1. Obtener el ID del usuario actual (Me da pereza hacer todo dashboard use client entonces se me ocurrio esta forma para minimizar ese abuso)
      const userResponse = await fetch("https://api.spotify.com/v1/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!userResponse.ok) {
        throw new Error("No se pudo obtener información del usuario");
      }

      const userData = await userResponse.json();
      const userId = userData.id;

      // 2. Crear la playlist
      const createPlaylistResponse = await fetch(
        `https://api.spotify.com/v1/users/${userId}/playlists`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: playlistTitle || "Mi Playlist",
            description: `Playlist generada con SonicFlow - ${new Date().toLocaleDateString()}`,
            public: false,
          }),
        }
      );

      if (!createPlaylistResponse.ok) {
        throw new Error("No se pudo crear la playlist");
      }

      const playlistData = await createPlaylistResponse.json();
      const playlistId = playlistData.id;

      // 3. Agregar las canciones a la playlist
      const trackUris = playlist.map((song) => song.uri).filter(Boolean);

      if (trackUris.length === 0) {
        throw new Error("No hay URIs válidas para agregar");
      }

      // Agregamos las canciones con las uris que dan en cada cancion
      const addTracksResponse = await fetch(
        `https://api.spotify.com/v1/playlists/${playlistId}/tracks`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            uris: trackUris,
          }),
        }
      );

      if (!addTracksResponse.ok) {
        throw new Error("No se pudieron agregar las canciones");
      }

      toast.success(
        `¡Playlist "${playlistTitle}" guardada en tu cuenta de Spotify!`
      );
    } catch (error) {
      console.error("Error al guardar la playlist a Spotify:", error);
      toast.error(`Error al guardar la playlist a Spotify: ${error.message}`);
    }
  };

  return (
    <main className={`flex flex-row overflow-hidden ${className || ""}`}>
      <TrackCard
        decade={decade}
        setDecade={setDecade}
        searchArtist={searchArtist}
        setSearchArtist={setSearchArtist}
        selectedArtist={selectedArtist}
        setSelectedArtist={setSelectedArtist}
        searchSong={searchSong}
        setSearchSong={setSearchSong}
        selectedGenres={selectedGenres}
        toggleGenre={toggleGenre}
        energyLevel={energyLevel}
        setEnergyLevel={setEnergyLevel}
        popularityScore={popularityScore}
        setPopularityScore={setPopularityScore}
        currentPopColor={currentPopColor}
        currentPopLabel={currentPopLabel}
        playList={playlist}
        setPlayList={setPlaylist}
      />
      <PlayListDisplay
        className="bg-gray-900 text-white p-4 flex-1 h-full min-h-0 overflow-y-auto"
        playList={playlist}
        setPlayList={setPlaylist}
        currentPopColor={currentPopColor}
        currentPopLabel={currentPopLabel}
        handleGenerate={handleGenerate} 
        handleAddMore={handleAddMore}
        handleClearPrefs={() => {
          handleClearPrefs(); // Limpia preferencia
          setPlaylist([]); // Limpio playlist
          toast.success("Preferencias y playlist limpiadas!");
        }}
        playlistTitle={playlistTitle}
        setPlaylistTitle={setPlaylistTitle}
        handleSavePlayList={handleSavePlayList}
      />
    </main>
  );
}

export default Main;
