import SerieCard from "./SerieCard";

function SeriesGrid({ series, onOpenDetails, isFavorite, onToggleFavorite }) {
  return (
    <div className="series-grid">
      {series.map((item) => {
        // Recorre el map de las series que hayan.
        // Si el item ya es un show (favoritos), úsalo directamente; si no, extrae show (búsqueda)
        const show = item.show || item;
        return (
          <SerieCard
            key={show.id}
            show={show}
            onOpenDetails={onOpenDetails} // Salta el dialog
            isFavorite={isFavorite(show.id)} // Verifica si esta marcada como favorita
            onToggleFavorite={onToggleFavorite} // Agrega o elimina de la lista de favoritos
          />
        );
      })}
    </div>
  );
}

export default SeriesGrid;
