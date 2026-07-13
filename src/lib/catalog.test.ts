import { describe, expect, it } from "vitest";

import { canPurchase, filterTracks } from "./catalog";
import type { Track } from "./tracks";

const fixtures: Track[] = [
  {
    id: "1",
    title: "Horizon Lines",
    slug: "horizon-lines",
    artistName: "Avery Cole",
    description: "Cinematic lift with patient strings.",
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
  },
  {
    id: "2",
    title: "Midnight Drive",
    slug: "midnight-drive",
    artistName: "Avery Cole",
    description: "Low-slung electronic soul.",
    bpm: 96,
    musicalKey: "A minor",
    genre: "Electronic",
    mood: "Nocturnal",
    tags: ["downtempo", "soul"],
    durationSeconds: 178,
    previewUrl: null,
    leasePriceCents: 2000,
    exclusivePriceCents: 20000,
    currency: "USD",
    status: "sold_exclusive",
  },
];

describe("filterTracks", () => {
  it("matches search terms across title and metadata", () => {
    expect(filterTracks(fixtures, "ambient", "all")).toEqual([fixtures[0]]);
    expect(filterTracks(fixtures, "midnight", "all")).toEqual([fixtures[1]]);
  });

  it("combines genre selection with a normalized search query", () => {
    expect(filterTracks(fixtures, "  SOUL ", "Electronic")).toEqual([fixtures[1]]);
  });

  it("returns an empty list when no track matches", () => {
    expect(filterTracks(fixtures, "bluegrass", "all")).toEqual([]);
  });
});

describe("canPurchase", () => {
  it("allows both license types while a track is available", () => {
    expect(canPurchase(fixtures[0], "lease")).toBe(true);
    expect(canPurchase(fixtures[0], "exclusive")).toBe(true);
  });

  it("blocks every future purchase after an exclusive sale", () => {
    expect(canPurchase(fixtures[1], "lease")).toBe(false);
    expect(canPurchase(fixtures[1], "exclusive")).toBe(false);
  });
});
