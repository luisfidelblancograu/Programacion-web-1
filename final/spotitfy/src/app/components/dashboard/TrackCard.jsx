"use client";

import React from "react";

import ArtistWidget from "@/app/components/dashboard/widgets/ArtistWidget";
import SearchSongWidget from "@/app/components/dashboard/widgets/SearchSongWidget";
import DecadeWidget from "@/app/components/dashboard/widgets/DecadeWidget";
import GenreWidget from "@/app/components/dashboard/widgets/GenreWidget";
import MoodWidget from "@/app/components/dashboard/widgets/MoodWidget";
import PopularityWidget from "@/app/components/dashboard/widgets/PopularityWidget";

const MOCK_DECADES = ["70s", "80s", "90s", "00s", "10s", "20s"];
const MOCK_GENRES = [
  "Pop",
  "Rock",
  "Hip Hop",
  "Indie",
  "R&B",
  "Jazz",
  "Electronic",
  "Metal",
  "Latino",
  "K-Pop",
];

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
          genres={MOCK_GENRES}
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
