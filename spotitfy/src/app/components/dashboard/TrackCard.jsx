"use client";

import React, { useState } from "react";
import { SlidersHorizontal, Menu } from "lucide-react";

import ArtistWidget from "@/app/components/dashboard/widgets/ArtistWidget";
import SearchSongWidget from "@/app/components/dashboard/widgets/SearchSongWidget";
import DecadeWidget from "@/app/components/dashboard/widgets/DecadeWidget";
import GenreWidget from "@/app/components/dashboard/widgets/GenreWidget";
import MoodWidget from "@/app/components/dashboard/widgets/MoodWidget";
import PopularityWidget from "@/app/components/dashboard/widgets/PopularityWidget";

const MOCK_DECADES = ["70s", "80s", "90s", "00s", "10s", "20s"];

const MOCK_GENRES_MAP = {
  Pop: [
    "pop",
    "indie-pop",
    "synth-pop",
    "power-pop",
    "pop-film",
    "k-pop",
    "j-pop",
    "j-idol",
    "cantopop",
    "mandopop",
  ],
  "Rock & Metal": [
    "rock",
    "rock-n-roll",
    "alt-rock",
    "alternative",
    "hard-rock",
    "punk",
    "punk-rock",
    "grunge",
    "emo",
    "goth",
    "metal",
    "heavy-metal",
    "death-metal",
    "black-metal",
    "metalcore",
    "grindcore",
    "metal-misc",
    "psych-rock",
    "rockabilly",
  ],
  "Electrónica & Dance": [
    "electronic",
    "electro",
    "edm",
    "house",
    "deep-house",
    "chicago-house",
    "progressive-house",
    "techno",
    "detroit-techno",
    "minimal-techno",
    "trance",
    "dubstep",
    "post-dubstep",
    "drum-and-bass",
    "breakbeat",
    "hardstyle",
    "idm",
    "club",
    "dance",
    "j-dance",
    "disco",
    "garage",
  ],
  "Hip-Hop, R&B & Soul": [
    "hip-hop",
    "r-n-b",
    "trip-hop",
    "soul",
    "funk",
    "groove",
    "gospel",
  ],
  "Latino & Caribeño": [
    "latin",
    "latino",
    "reggaeton",
    "salsa",
    "samba",
    "bossanova",
    "mpb",
    "pagode",
    "forro",
    "sertanejo",
    "tango",
    "reggae",
    "dancehall",
    "dub",
    "ska",
    "afrobeat",
  ],
  "Jazz, Blues & Clásica": [
    "jazz",
    "blues",
    "classical",
    "opera",
    "piano",
    "guitar",
  ],
  "Folk & Country": [
    "folk",
    "country",
    "bluegrass",
    "honky-tonk",
    "acoustic",
    "singer-songwriter",
    "songwriter",
  ],
  "Mood & Ambiente": [
    "chill",
    "ambient",
    "new-age",
    "sleep",
    "study",
    "rainy-day",
    "happy",
    "sad",
    "romance",
    "summer",
  ],
  "Actividades & Temáticas": [
    "party",
    "work-out",
    "road-trip",
    "holidays",
    "children",
    "kids",
    "disney",
    "anime",
    "movies",
    "soundtracks",
    "show-tunes",
    "comedy",
  ],
  "Mundo & Regional": [
    "world-music",
    "brazil",
    "british",
    "german",
    "spanish",
    "swedish",
    "indian",
    "iranian",
    "turkish",
    "malay",
    "philippines-opm",
  ],
};

function TrackCard({
  className,
  decade,
  setDecade,
  searchArtist,
  setSearchArtist,
  searchSong,
  setSearchSong,
  selectedGenres,
  toggleGenre,
  energyLevel,
  setEnergyLevel,
  popularityScore,
  setPopularityScore,
  currentPopColor,
  currentPopLabel,
  setSelectedArtist,
  selectedArtist,
  playList,
  setPlayList,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Boton Flotante (Solo para tamaño menor a 1024 px (lg <--> md)) */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed bottom-6 right-6 bg-emerald-500 p-4 rounded-full shadow-lg z-40 hover:bg-emerald-600 transition-colors"
        aria-label="Abrir filtros"
      >
        <SlidersHorizontal size={24} />
      </button>

      {/* Overlay (Solo para tamaño menor a 1024 px (lg <--> md)) */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 z-45"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Drawer */}
      <section
        className={`bg-gray-800 text-white flex flex-col
          fixed inset-y-0 left-0 w-[85%] max-w-sm z-50 transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:static lg:translate-x-0 lg:w-80 lg:shrink-0 lg:h-full lg:min-h-0 lg:transition-none lg:z-auto`}
      >
        <div className="flex p-4 pb-0">
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden hover:text-emerald-500 transition-colors"
            aria-label="Cerrar filtros"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Secciones Widget */}
        <div className="flex-1 overflow-y-auto p-4 pt-4">
          <ArtistWidget
            className="space-y-3 mb-4 bg-gray-700 p-4 rounded"
            searchArtist={searchArtist}
            setSearchArtist={setSearchArtist}
            selectedArtist={selectedArtist}
            setSelectedArtist={setSelectedArtist}
          />
          <SearchSongWidget
            className="space-y-3 mb-4 bg-gray-700 p-4 rounded"
            searchSong={searchSong}
            setSearchSong={setSearchSong}
            playList={playList}
            setPlayList={setPlayList}
          />
          <DecadeWidget
            className="space-y-3 mb-4 bg-gray-700 p-4 rounded"
            decades={MOCK_DECADES}
            decadeValue={decade}
            setDecadeValue={setDecade}
          />
          <GenreWidget
            className="space-y-3 mb-4 bg-gray-700 p-4 rounded"
            genres={MOCK_GENRES_MAP}
            selectedGenres={selectedGenres}
            toggleGenre={toggleGenre}
          />
          <MoodWidget
            className="space-y-3 mb-4 bg-gray-700 p-4 rounded"
            energyLevel={energyLevel}
            setEnergyLevel={setEnergyLevel}
          />
          <PopularityWidget
            className="space-y-3 mb-4 bg-gray-700 p-4 rounded"
            popularityScore={popularityScore}
            setPopularityScore={setPopularityScore}
            currentPopColor={currentPopColor}
            currentPopLabel={currentPopLabel}
          />
        </div>
      </section>
    </>
  );
}

export default TrackCard;
