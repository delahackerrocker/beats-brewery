"use client";

import { useMemo, useState } from "react";

import { filterTracks } from "@/lib/catalog";
import type { Track } from "@/lib/tracks";
import { SearchIcon } from "./icons";
import { TrackRow } from "./track-row";

interface CatalogProps {
  tracks: Track[];
}

export function Catalog({ tracks }: CatalogProps) {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("all");
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
  const genres = useMemo(
    () => Array.from(new Set(tracks.map((track) => track.genre))).sort(),
    [tracks],
  );
  const visibleTracks = useMemo(
    () => filterTracks(tracks, query, genre),
    [tracks, query, genre],
  );
  const selectedTrack = tracks.find((track) => track.id === selectedTrackId);

  return (
    <section className="catalog-section" id="catalog" aria-labelledby="catalog-title">
      <div className="filter-band">
        <div className="filter-band__inner">
          <label>
            <span>Genre</span>
            <select value={genre} onChange={(event) => setGenre(event.target.value)}>
              <option value="all">All genres</option>
              {genres.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
          <label className="search-field">
            <span>Search the catalog</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Title, mood, or tag"
            />
            <SearchIcon />
          </label>
        </div>
      </div>

      <div className="catalog-shell">
        <div className="section-heading">
          <div>
            <p className="section-index" aria-hidden="true">01 / Catalog</p>
            <h2 id="catalog-title">On tap</h2>
            <p>Original tracks ready for your next project.</p>
          </div>
          <p className="result-count" aria-live="polite">
            {visibleTracks.length} {visibleTracks.length === 1 ? "track" : "tracks"}
          </p>
        </div>

        {selectedTrack ? (
          <p className="preview-status" role="status">
            Demo preview selected: <strong>{selectedTrack.title}</strong>. Audio files will be connected in the next catalog milestone.
          </p>
        ) : null}

        <div className="track-list">
          {visibleTracks.map((track) => (
            <TrackRow
              key={track.id}
              track={track}
              isSelected={selectedTrackId === track.id}
              onPreview={(item) => setSelectedTrackId(item.id)}
            />
          ))}
        </div>

        {visibleTracks.length === 0 ? (
          <div className="empty-state">
            <h3>No tracks match that pour.</h3>
            <p>Try a different title, mood, tag, or genre.</p>
            <button type="button" onClick={() => { setQuery(""); setGenre("all"); }}>
              Clear filters
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
