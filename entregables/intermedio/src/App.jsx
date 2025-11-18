import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Main from "./components/Main";
import Dialog from "./components/Dialog";

function App() {
  const [searchQuery, setSearchQuery] = useState(""); // Buscar series
  const [series, setSeries] = useState([]); // Series obtenidas de la búsqueda
  const [selectedSerie, setSelectedSerie] = useState(null); // Serie seleccionada para detalles
  const [showListFavorites, setShowListFavorites] = useState(false); // Mostrar lista de favoritos
  const [loading, setLoading] = useState(false); // Simulacion de carga

  // Inicializar favorites directamente desde localStorage
  const [favorites, setFavorites] = useState(() => {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  });

  // Cargar series iniciales al montar el componente
  useEffect(() => {
    loadInitialSeries();
  }, []);

  // Guardar favoritos en localStorage cada vez que cambien
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites)); // Guarda en localStorage el json
  }, [favorites]);

  // Cargar series iniciales al abrir la página
  const loadInitialSeries = async () => {
    setLoading(true);
    try {
      const res = await fetch(`https://api.tvmaze.com/shows?page=1`);
      const data = await res.json();
      setSeries(data);
    } catch (err) {
      console.error("Error al cargar series iniciales:", err);
    } finally {
      setLoading(false);
    }
  };

  // Buscar series en la API de TVMaze
  const searchSeries = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true); // Iniciar Loading
    try {
        
      const res = await fetch(
        `https://api.tvmaze.com/search/shows?q=${searchQuery}`
      );
      const data = await res.json();

      setSeries(data); // Actualizo las series con los resultados dados

      setShowListFavorites(false); // Cambio a vista de resultados

    } catch (err) {
      console.error("Error al buscar series:", err);
    } finally {
      setLoading(false); // Finalizar Loading
    }
  };

  // Verificar si una serie está en favoritos
  const isFavorite = (showId) => {
    return favorites.some((fav) => fav.id === showId);
  };

  // Añadir o quitar de favoritos
  const toggleFavorite = (show) => {
    if (isFavorite(show.id)) {
      // Si esta en favoritos lo elimina de la lista

      setFavorites(favorites.filter((fav) => fav.id !== show.id));
    } else {
      // Y viceversa

      setFavorites([...favorites, show]);
    }
  };

  // Abrir modal de detalles
  const openModalDetails = (show) => {
    setSelectedSerie(show);
  };

  // Cerrar modal
  const closeModal = () => {
    setSelectedSerie(null);
  };

  return (
    <div className="app">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={searchSeries}
        showListFavorites={showListFavorites}
        setShowListFavorites={setShowListFavorites}
      />

      <Main
        showFavorites={showListFavorites}
        favorites={favorites}
        isFavorite={isFavorite}
        onToggleFavorite={toggleFavorite}
        series={series}
        loading={loading}
        onOpenDetails={openModalDetails}
      />

      <Dialog
        show={selectedSerie}
        onClose={closeModal}
        isFavorite={selectedSerie ? isFavorite(selectedSerie.id) : false}
        onToggleFavorite={toggleFavorite}
      />
    </div>
  );
}

export default App;
