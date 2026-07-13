"use client";

import { canPurchase } from "@/lib/catalog";
import type { Track } from "@/lib/tracks";
import { ArrowIcon, PlayIcon } from "./icons";

interface TrackRowProps {
  track: Track;
  isSelected: boolean;
  onPreview: (track: Track) => void;
}

export function TrackRow({ track, isSelected, onPreview }: TrackRowProps) {
  const minutes = Math.floor(track.durationSeconds / 60);
  const seconds = String(track.durationSeconds % 60).padStart(2, "0");
  const leaseAvailable = canPurchase(track, "lease");
  const exclusiveAvailable = canPurchase(track, "exclusive");

  return (
    <article className={`track-row${isSelected ? " track-row--selected" : ""}`}>
      <div className="track-art" aria-hidden="true">
        <span className="track-art__line" />
        <span className="track-art__sun" />
      </div>

      <button
        className="preview-button"
        type="button"
        aria-label={`${isSelected ? "Selected demo preview" : "Select demo preview"} for ${track.title}`}
        aria-pressed={isSelected}
        onClick={() => onPreview(track)}
      >
        <PlayIcon />
      </button>

      <div className="track-copy">
        <div className="track-copy__heading">
          <h3>{track.title}</h3>
          <span>{track.mood}</span>
        </div>
        <p>{track.description}</p>
        <div className="track-tags" aria-label="Track tags">
          {[track.genre, ...track.tags.slice(0, 2)].map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="waveform" aria-hidden="true">
          {Array.from({ length: 32 }, (_, index) => (
            <i key={index} style={{ height: `${22 + ((index * 17) % 64)}%` }} />
          ))}
        </div>
      </div>

      <dl className="track-meta">
        <div><dt>BPM</dt><dd>{track.bpm}</dd></div>
        <div><dt>Key</dt><dd>{track.musicalKey}</dd></div>
        <div><dt>Length</dt><dd>{minutes}:{seconds}</dd></div>
      </dl>

      <div className="track-actions">
        {leaseAvailable && exclusiveAvailable ? (
          <>
            <a className="track-action track-action--outline" href="#licensing">
              Lease · ${(track.leasePriceCents / 100).toFixed(0)}
              <ArrowIcon />
            </a>
            <a className="track-action track-action--gold" href="#licensing">
              Exclusive · ${(track.exclusivePriceCents / 100).toFixed(0)}
              <ArrowIcon />
            </a>
          </>
        ) : (
          <div className="sold-state">
            <strong>Sold exclusive</strong>
            <span>No longer available for new licenses</span>
          </div>
        )}
      </div>
    </article>
  );
}
