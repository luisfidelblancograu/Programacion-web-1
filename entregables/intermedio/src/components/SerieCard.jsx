// Componente de tarjeta de una serie
function SerieCard({ show, onOpenDetails, isFavorite, onToggleFavorite }) {
  return (
    <div className="serie-card">
      <img
        src={
          show.image?.medium || // Caso de que contega imagen
          "https://www.shutterstock.com/image-vector/outline-thumbnail-icon-image-preview-260nw-2338959493.jpg" // Caso de que no tenga imagen
        }
        alt={show.name}
        onClick={() => onOpenDetails(show)}
        className="serie-image"
      />
      <div className="serie-info">
        <h3 onClick={() => onOpenDetails(show)}>{show.name}</h3>
        <button
          className={`btn-favorite ${isFavorite ? "active" : ""}`}
          onClick={() => onToggleFavorite(show)}
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>
    </div>
  );
}

export default SerieCard;
