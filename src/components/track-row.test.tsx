import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { TrackRow } from "./track-row";
import type { Track } from "@/lib/tracks";

const availableTrack: Track = {
  id: "track-1",
  title: "Horizon Lines",
  slug: "horizon-lines",
  artistName: "Avery Cole",
  description: "Patient strings.",
  bpm: 88,
  musicalKey: "C minor",
  genre: "Cinematic",
  mood: "Expansive",
  tags: ["orchestral", "ambient"],
  durationSeconds: 146,
  previewUrl: null,
  leasePriceCents: 2000,
  exclusivePriceCents: 20000,
  currency: "USD",
  status: "available",
};

describe("TrackRow", () => {
  it("renders prices and purchase actions for an available track", () => {
    const html = renderToStaticMarkup(
      <TrackRow
        track={availableTrack}
        isSelected={false}
        onPreview={() => undefined}
      />,
    );

    expect(html).toContain("Lease · $20");
    expect(html).toContain("Exclusive · $200");
    expect(html).not.toContain("Sold exclusive");
  });

  it("replaces purchase actions with the sold-exclusive state", () => {
    const html = renderToStaticMarkup(
      <TrackRow
        track={{ ...availableTrack, status: "sold_exclusive" }}
        isSelected={false}
        onPreview={() => undefined}
      />,
    );

    expect(html).toContain("Sold exclusive");
    expect(html).toContain("No longer available for new licenses");
    expect(html).not.toContain("Lease · $20");
  });
});
