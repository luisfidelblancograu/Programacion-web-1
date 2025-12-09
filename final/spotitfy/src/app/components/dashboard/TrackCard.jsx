"use client";

import React from "react";

import ArtistWidget from "@/app/components/dashboard/widgets/ArtistWidget";
import SearchSongWidget from "@/app/components/dashboard/widgets/SearchSongWidget";
import DecadeWidget from "@/app/components/dashboard/widgets/DecadeWidget";
import GenreWidget from "@/app/components/dashboard/widgets/GenreWidget";
import MoodWidget from "@/app/components/dashboard/widgets/MoodWidget";
import PopularityWidget from "@/app/components/dashboard/widgets/PopularityWidget";

const MOCK_DECADES = ["70s", "80s", "90s", "00s", "10s", "20s"];

const MOCK_GENRES_MAP = {
  "Pop": [
    "pop",
    "indie-pop",
    "synth-pop",
    "power-pop",
    "pop-film",
    "k-pop",
    "j-pop",
    "j-idol",
    "cantopop",
    "mandopop"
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
    "rockabilly"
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
    "garage"
  ],
  "Hip-Hop, R&B & Soul": [
    "hip-hop",
    "r-n-b",
    "trip-hop",
    "soul",
    "funk",
    "groove",
    "gospel"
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
    "afrobeat"
  ],
  "Jazz, Blues & Clásica": [
    "jazz",
    "blues",
    "classical",
    "opera",
    "piano",
    "guitar"
  ],
  "Folk & Country": [
    "folk",
    "country",
    "bluegrass",
    "honky-tonk",
    "acoustic",
    "singer-songwriter",
    "songwriter"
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
    "summer"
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
    "comedy"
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
    "philippines-opm"
  ]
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
  return (
    <section
      className={`bg-gray-800 text-white flex flex-col ${className || ""}`}
    >
      <h2 className="text-2xl font-bold p-4 pb-0">Track Card</h2>
      <div className="flex-1 overflow-y-auto p-4 pt-4">
        <ArtistWidget
          searchArtist={searchArtist}
          setSearchArtist={setSearchArtist}
          selectedArtist={selectedArtist}
          setSelectedArtist={setSelectedArtist}
        />
        <SearchSongWidget
          searchSong={searchSong}
          setSearchSong={setSearchSong}
          playList={playList}
          setPlayList={setPlayList}
        />
        <DecadeWidget
          decades={MOCK_DECADES}
          decadeValue={decade}
          setDecadeValue={setDecade}
        />
        <GenreWidget
          genres={MOCK_GENRES_MAP}
          selectedGenres={selectedGenres}
          toggleGenre={toggleGenre}
        />
        <MoodWidget energyLevel={energyLevel} setEnergyLevel={setEnergyLevel} />
        <PopularityWidget
          popularityScore={popularityScore}
          setPopularityScore={setPopularityScore}
          currentPopColor={currentPopColor}
          currentPopLabel={currentPopLabel}
        />
      </div>
    </section>
  );
}

export default TrackCard;
