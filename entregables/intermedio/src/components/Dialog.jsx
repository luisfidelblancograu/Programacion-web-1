// Componente que genera como una ventana emergente con detalles de la serie
function Dialog({ show, onClose, isFavorite, onToggleFavorite }) {
  if (!show) return null;

  return (
    <div className="dialog-overlay" onClick={onClose}> {/* Todo lo que este fuera del contenido se sale automaticamente del Dialog */}
      <div className="dialog-content" onClick={(e) => e.stopPropagation()}> {/* Evita la propagacion de eventos por causa del primer div */}
        <button className="dialog-close" onClick={onClose}>
          ×
        </button>
        <div className="dialog-body">
          <img
            src={
              show.image?.original ||
              "https://via.placeholder.com/400x600?text=No+Image"
            }
            alt={show.name}
            className="dialog-image"
          />
          <div className="dialog-info">
            <h2>{show.name}</h2>

            <div className="dialog-meta">
              {show.rating?.average && <span>⭐ {show.rating.average}/10</span>}
              {show.premiered && <span>📅 {show.premiered}</span>}
              {show.status && <span>📺 {show.status}</span>}
            </div>

            {show.genres && show.genres.length > 0 && (
              <div className="genres">
                {show.genres.map((genre, idx) => (
                  <span key={idx} className="genre-tag">
                    {genre}
                  </span>
                ))}
              </div>
            )}

            {show.summary && (
              <div
                className="summary"
                dangerouslySetInnerHTML={{ __html: show.summary }}
              />
            )}

            {show.network && (
              <p>
                <strong>Red:</strong> {show.network.name}
              </p>
            )}

            {show.officialSite && (
              <a
                href={show.officialSite}
                target="_blank"
                rel="noopener noreferrer"
                className="official-link"
              >
                Sitio Oficial - 
              </a>
            )}
            <button
              className={`btn-favorite-modal ${isFavorite ? "active" : ""}`}
              onClick={() => onToggleFavorite(show)}
            >
              {isFavorite ? "★ Quitar de Favoritos" : "☆ Añadir a Favoritos"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dialog;
