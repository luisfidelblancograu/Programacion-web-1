import SeriesGrid from "./SeriesGrid";

function Main({
  showFavorites,
  favorites,
  isFavorite,
  onToggleFavorite,
  series,
  loading,
  onOpenDetails,
  
}) {
  return (
    <main className="main">
      {showFavorites ? ( // Mostrar lista de favoritos
        <>
          <h2 className="section-title">Mis Series Favoritas</h2>
          {favorites.length === 0 ? (
            <p className="empty-message">
              No tienes series favoritas aún.
            </p>
          ) : (
            <SeriesGrid
              series={favorites}
              onOpenDetails={onOpenDetails}
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
            />
          )}
        </>
      ) : ( // Mostrar lista de series buscadas
        <>
          {series.length === 0 && !loading && ( // En caso de que no haya series
            <div className="welcome">
              <h2>Bienvenido a TV Series Finder</h2>
              <p>Usa el buscador para encontrar tus series favoritas</p>
            </div>
          )}
          {loading && <p className="loading">Cargando series...</p>} {/* En caso de que este simulando el cargando */}
          {series.length > 0 && ( // Si hay series
            <>
              <SeriesGrid
                series={series}
                onOpenDetails={onOpenDetails}
                isFavorite={isFavorite}
                onToggleFavorite={onToggleFavorite}
              />
            </>
          )}
        </>
      )}
    </main>
  );
}

export default Main;
