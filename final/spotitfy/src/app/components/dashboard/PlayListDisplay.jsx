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
  Star,
} from "lucide-react";
import React from "react";
import { useState, useEffect } from "react";

import SongSlide from "./widgets/playlistSection/SongSlide";
import TitleSlide from "./widgets/playlistSection/TitleSlide";
import TopInfoBar from "./widgets/playlistSection/TopInfoBar";
import SongSlideEmpty from "./widgets/playlistSection/SongSlideEmpty";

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
  handleSavePlayList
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
  const [showFavorites, setShowFavorites] = useState(false);
  const [favoritesList, setFavoritesList] = useState([]);

  // Cargar favoritos desde localStorage al montar el componente
  useEffect(() => {
    const savedFavorites = localStorage.getItem("favoriteSongs");
    if (savedFavorites) {
      try {
        const favorites = JSON.parse(savedFavorites);
        setFavoritesList(favorites);
      } catch (error) {
        console.error("Error loading favorites from localStorage:", error);
      }
    }
  }, []);

  // Marcar canciones como favoritas cuando cambia la playlist
  useEffect(() => {
    if (playList.length > 0 && favoritesList.length > 0) {
      const updatedPlaylist = playList.map((song) => ({
        ...song,
        isFavorite: favoritesList.some((fav) => fav.id === song.id),
      }));

      // Solo actualizar si hay cambios
      const hasChanges = updatedPlaylist.some(
        (song, idx) => song.isFavorite !== playList[idx].isFavorite
      );

      if (hasChanges) {
        setPlayList(updatedPlaylist);
      }
    }
  }, [playList.length, favoritesList]);

  // Formatear duración de ms a mm:ss
  const formatTime = (durationMs) => {
    const minutes = Math.floor(durationMs / 60000);
    const seconds = Math.floor((durationMs % 60000) / 1000);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const toggleFavorite = (id) => {
    // Buscar la canción en la playlist actual
    const song = playList.find((s) => s.id === id);

    if (song) {
      // Actualizar el estado de favorito en la playlist
      setPlayList(
        playList.map((s) =>
          s.id === id ? { ...s, isFavorite: !s.isFavorite } : s
        )
      );

      // Actualizar la lista de favoritos persistente
      const isFavorite = song.isFavorite;
      let updatedFavorites;

      if (isFavorite) {
        // Si ya es favorita, quitarla de favoritos
        updatedFavorites = favoritesList.filter((fav) => fav.id !== id);
      } else {
        // Si no es favorita, agregarla a favoritos
        updatedFavorites = [...favoritesList, { ...song, isFavorite: true }];
      }

      setFavoritesList(updatedFavorites);
      localStorage.setItem("favoriteSongs", JSON.stringify(updatedFavorites));
    }
  };

  const deleteSong = (id) => {
    setPlayList(playList.filter((song) => song.id !== id));

    // Si se elimina de favoritos, también quitarla de la lista persistente
    if (showFavorites) {
      const updatedFavorites = favoritesList.filter((fav) => fav.id !== id);
      setFavoritesList(updatedFavorites);
      localStorage.setItem("favoriteSongs", JSON.stringify(updatedFavorites));
    }
  };

  const handleToggleListView = () => {
    setShowFavorites(!showFavorites);
  };



  return (
    <div className={`bg-gray-900 text-white p-4 ${className || ""}`}>
      {/* Top Info Bar */}
      <div className="bg-gradient-to-b from-zinc-800/50 to-transparent p-8 pb-4">
        <TopInfoBar
          currentPopColor={currentPopColor}
          currentPopLabel={currentPopLabel}
          playList={playList}
          totalDurationStr={totalDurationStr}
          playlistTitle={playlistTitle}
          setPlaylistTitle={setPlaylistTitle}
          handleGenerate={handleGenerate}
          handleAddMore={handleAddMore}
          handleClearPrefs={handleClearPrefs}
          isGenerating={isGenerating}
          setIsGenerating={setIsGenerating}
          handleToggleListView={handleToggleListView}
          showFavorites={showFavorites}
          favoritesCount={favoritesList.length}
          handleSavePlayList={handleSavePlayList}
        />
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-20 custom-scrollbar">
        {/* Table Header */}
        <TitleSlide />
        {/* Song List Slide */}
        {showFavorites ? (
          // Mostrar lista de favoritos
          favoritesList.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-zinc-500">
              <Heart size={48} className="mb-4 opacity-20" />
              <p>No tienes canciones favoritas.</p>
              <p className="text-sm">
                Marca canciones como favoritas para verlas aquí.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {favoritesList.map((song, idx) => (
                <SongSlide
                  key={song.id}
                  idx={idx}
                  song={song}
                  formatTime={formatTime}
                  toggleFavorite={toggleFavorite}
                  deleteSong={deleteSong}
                />
              ))}
            </div>
          )
        ) : // Mostrar playlist normal
        playList.length === 0 ? (
          <SongSlideEmpty />
        ) : (
          <div className="space-y-1">
            {playList.map((song, idx) => (
              <SongSlide
                key={song.id}
                idx={idx}
                song={song}
                formatTime={formatTime}
                toggleFavorite={toggleFavorite}
                deleteSong={deleteSong}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default PlayListDisplay;
