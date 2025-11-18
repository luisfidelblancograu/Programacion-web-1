import "./SearchBar.css";

// Componente de barra de búsqueda
function SearchBar({ searchQuery, setSearchQuery, onSearch, loading }) {
  return (
    <form onSubmit={onSearch} className="search-form">
      <input
        className="search-input"
        type="text"
        placeholder="Buscar series..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <button type="submit" className="btn-search" disabled={loading}>
        Buscar 🔍 
      </button>
    </form>
  );
}

export default SearchBar;
