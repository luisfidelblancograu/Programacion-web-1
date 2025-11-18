import SearchBar from "./SearchBar";


// Header, contiene el buscador y el boton de favoritos
function Header({
  searchQuery,
  setSearchQuery,
  onSearch,
  showListFavorites,
  setShowListFavorites,
}) {
  return (
    <header className="header">
      <h1>TV Series Finder</h1>
      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={onSearch}
      />
      <button
        className={`btn-favorites ${showListFavorites ? "active" : ""}`}
        onClick={() => setShowListFavorites(!showListFavorites)}
      >
        ★ Favoritos
      </button>
    </header>
  );
}

export default Header;
