"use client";

import React from "react";
import PlayListDisplay from "./PlayListDisplay";
import TrackCard from "./TrackCard";
import { useState } from "react";

function Main({ className }) {
  // TODO: USAR LOS USESTATES NECESARIOS PARA MANEJAR LA INFORMACION

  // State for widgets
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

  const selectSuggestedArtist = (name) => {
    setSearchArtist(name);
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
    setSelectedGenres([]);
    setEnergyLevel(50);
    setPopularityScore(70);
  };

  // Actions
  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate API call
    setTimeout(() => {
      const popLabel = getPopularityLabel(popularityScore);
      const newSongs = Array.from({ length: 5 }, (_, i) =>
        generateRandomSong(Date.now() + i, energyLevel, popLabel)
      );
      setPlaylist(newSongs);
      setIsGenerating(false);
    }, 800);
  };

  const handleAddMore = () => {
    const popLabel = getPopularityLabel(popularityScore);
    const newSong = generateRandomSong(Date.now(), energyLevel, popLabel);
    setPlaylist([...playlist, newSong]);

    const toggleFavorite = (id) => {
      setPlaylist(
        playlist.map((song) =>
          song.id === id ? { ...song, isFavorite: !song.isFavorite } : song
        )
      );
    };

    const deleteSong = (id) => {
      setPlaylist(playlist.filter((song) => song.id !== id));
    };
  };

  return (
    <main className={`grid grid-cols-8 overflow-hidden ${className || ""}`}>
      <TrackCard
        className="col-span-2 h-full min-h-0"
        decade={decade}
        setDecade={setDecade}
        searchArtist={searchArtist}
        setSearchArtist={setSearchArtist}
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
        selectedArtist={selectedArtist}
        setSelectedArtist={setSelectedArtist}
        playList={playlist}
        setPlayList={setPlaylist}
      ></TrackCard>
      <PlayListDisplay className="col-span-6 h-full min-h-0 overflow-y-auto"></PlayListDisplay>
    </main>
  );
}

export default Main;
