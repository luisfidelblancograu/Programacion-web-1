import React from "react";
import { useState, useEffect } from "react";

import SongSlide from "./widgets/playlistSection/SongSlide";
import TitleSlide from "./widgets/playlistSection/TitleSlide";
import TopInfoBar from "./widgets/playlistSection/TopInfoBar";
import SongSlideEmpty from "./widgets/playlistSection/SongSlideEmpty";
import FavoriteSlideEmpty from "./widgets/playlistSection/FavoriteSlideEmpty";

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
  // Calcula la duracion total de la playlist
  const totalDurationMs = playList.reduce((total, track) => total + track.duration_ms, 0);
  const totalMinutes = Math.floor(totalDurationMs / 60000);
  const totalSeconds = Math.floor((totalDurationMs % 60000) / 1000);
  const totalDurationStr = `${totalMinutes} min ${totalSeconds < 10 ? "0" : ""}${totalSeconds} sec`;

  const [isGenerating, setIsGenerating] = useState(false); // Estado de generación de playlist
  const [showFavorites, setShowFavorites] = useState(false); // Flag para mostrar solo favoritos o viceversa
  const [favoritesList, setFavoritesList] = useState([]); // Lista de canciones favoritas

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

  // Marcar canciones como favoritas cuando cambia la playlist (Entiendo que es asi lo que pide)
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

  // ? Funciones para la cancion individual

  // Formatear duración de ms a mm:ss --> Para una cancion individual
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

  // ? Funciones para la cancion individual

  // Cambiar vista entre favoritos y playlist normal
  const handleToggleListView = () => {
    setShowFavorites(!showFavorites);
  };



  return (
    <div className={`${className || ""}`}>
      {/* Informacion en la parte superior */}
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
            <FavoriteSlideEmpty />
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
