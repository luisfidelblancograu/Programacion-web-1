"use client";

import React from "react";
import PlayListDisplay from "./PlayListDisplay";
import TrackCard from "./TrackCard";
import { useState } from "react";
import { getAccessToken } from "@/lib/auth";
import { toast } from 'sonner';

function Main({ className }) {
  // State for widgets -- TRACKCARD
  const [decade, setDecade] = useState(null);
  const [searchArtist, setSearchArtist] = useState("");
  const [searchSong, setSearchSong] = useState("");
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [energyLevel, setEnergyLevel] = useState(50);
  const [popularityScore, setPopularityScore] = useState(70);

  const [selectedArtist, setSelectedArtist] = useState([]);

  const toggleGenre = (genre) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const getPopularityLabel = (val) => {
    if (val >= 80) return "Mainstream";
    if (val >= 50) return "Popular";
    return "Underground";
  };

  const getPopularityColor = (val) => {
    if (val >= 80) return "text-emerald-400";
    if (val >= 50) return "text-blue-400";
    return "text-purple-400";
  };

  const currentPopLabel = getPopularityLabel(popularityScore);
  const currentPopColor = getPopularityColor(popularityScore);

  // Playlist

  // State for playlist
  const [playlist, setPlaylist] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleClearPrefs = () => {
    setDecade(null);
    setSearchArtist("");
    setSearchSong("");
    setSelectedArtist([]);
    setSelectedGenres([]);
    setEnergyLevel(50);
    setPopularityScore(70);
  };

  // Actions
  const handleGenerate = async () => {
    setIsGenerating(true);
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
    } catch (error) {
      console.error("Error generating playlist:", error);
      toast.error("Error generating playlist. Please try again.");
    } finally {
      setIsGenerating(false);
      toast.success("Playlist generated successfully!");
    }
  };

  // State for widgets -- TRACKCARD

  // State for widgets -- PLAYLIST DISPLAY

  const [playlistTitle, setPlaylistTitle] = useState("Mi Playlist");

  // Construir query de búsqueda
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
        randomTerms[Math.floor(Math.random() * randomTerms.length)];
      queryParts.push(randomTerm);
    }

    return queryParts.join(" ");
  };

  // Buscar canciones en Spotify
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

  // Obtener audio features y filtrar por energía
  const filterByEnergy = async (tracks, token) => {
    const trackIds = tracks
      .slice(0, 50)
      .map((t) => t.id)
      .join(",");

    const response = await fetch(
      `https://api.spotify.com/v1/audio-features?ids=${trackIds}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await response.json();
    const audioFeatures = data.audio_features || [];

    // Mapear energía a tracks
    const tracksWithEnergy = tracks.slice(0, 50).map((track, index) => ({
      ...track,
      energy: audioFeatures[index]?.energy || 0.5,
    }));

    // Filtrar por energía
    const targetEnergy = energyLevel / 100;
    const filtered = tracksWithEnergy.filter(
      (track) => Math.abs(track.energy - targetEnergy) <= 0.25
    );

    return filtered.length > 0 ? filtered : tracksWithEnergy;
  };

  // Obtener etiqueta de energía
  const getEnergyLabel = (energy) => {
    if (energy >= 0.8) return "Alta Energía";
    if (energy >= 0.5) return "Media Energía";
    return "Baja Energía";
  };

  // Crear objeto de canción
  const createSongObject = (track) => {
    const popLabel = getPopularityLabel(track.popularity);
    const energyLabel =
      track.energy !== undefined
        ? getEnergyLabel(track.energy)
        : "Energía Desconocida";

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

  // Función principal
  const generateRandomSong = async () => {
    try {
      const query = buildSearchQuery();
      const token = getAccessToken();

      const tracks = await searchSpotifyTracks(query, token);
      if (tracks.length === 0) return null;

      const popularityFiltered = filterByPopularity(tracks);
      const energyFiltered = await filterByEnergy(popularityFiltered, token);

      const randomTrack =
        energyFiltered[Math.floor(Math.random() * energyFiltered.length)];

      return createSongObject(randomTrack);
    } catch (error) {
      console.error("Error generating random song:", error);
      return null;
    }
  };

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

  return (
    <main className={`grid grid-cols-8 overflow-hidden ${className || ""}`}>
      <TrackCard
        className="col-span-2 h-full min-h-0"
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
      ></TrackCard>
      <PlayListDisplay
        className="col-span-6 h-full min-h-0 overflow-y-auto"
        playList={playlist}
        setPlayList={setPlaylist}
        currentPopColor={currentPopColor}
        currentPopLabel={currentPopLabel}
        handleGenerate={handleGenerate}
        handleAddMore={handleAddMore}
        handleClearPrefs={() => {
          handleClearPrefs();
          setPlaylist([]);
          toast.success("Preferencias y playlist limpiadas!");
        }}
        playlistTitle={playlistTitle}
        setPlaylistTitle={setPlaylistTitle}
      ></PlayListDisplay>
    </main>
  );
}

export default Main;
