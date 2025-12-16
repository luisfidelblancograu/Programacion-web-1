import ActionButtons from "./ActionButtons";
import InfoSlide from "./InfoSlide";

function TopInfoBar({
  playlistTitle,
  setPlaylistTitle,
  totalDurationStr,
  currentPopColor,
  currentPopLabel,
  playList,
  handleGenerate,
  handleAddMore,
  handleClearPrefs,
  isGenerating,
  setIsGenerating,
  handleSavePlayList,
  handleToggleListView,
  showFavorites,
  favoritesCount,
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
      <div className="flex-1">
        {/* Titulo de la playlist modificable */}
        <input
          type="text"
          value={playlistTitle}
          onChange={(e) => setPlaylistTitle(e.target.value)}
          className="text-4xl font-bold text-white mb-2 bg-transparent border-b-2 border-transparent hover:border-zinc-600 focus:border-emerald-500 focus:outline-none transition-colors w-full max-w-md"
          placeholder="Nombre de la playlist"
        />

        <InfoSlide
          totalDurationStr={totalDurationStr}
          currentPopColor={currentPopColor}
          currentPopLabel={currentPopLabel}
          playList={playList}
        />
      </div>

      {/* Action Buttons */}
      <ActionButtons
        isGenerating={isGenerating}
        handleAddMore={handleAddMore}
        handleClearPrefs={handleClearPrefs}
        handleGenerate={handleGenerate}
        setIsGenerating={setIsGenerating}
        handleSavePlayList={handleSavePlayList}
        handleToggleListView={handleToggleListView}
        showFavorites={showFavorites}
        favoritesCount={favoritesCount}
      ></ActionButtons>
    </div>
  );
}

export default TopInfoBar;
