export type TrackStatus = "draft" | "available" | "sold_exclusive" | "hidden";

export type LicenseType = "lease" | "exclusive";

export interface Track {
  id: string;
  title: string;
  slug: string;
  artistName: string;
  description: string;
  bpm: number;
  musicalKey: string;
  genre: string;
  mood: string;
  tags: string[];
  durationSeconds: number;
  previewUrl: string | null;
  leasePriceCents: number;
  exclusivePriceCents: number;
  currency: "USD";
  status: TrackStatus;
}

export const tracks: Track[] = [
  {
    id: "trk_horizon_lines",
    title: "Horizon Lines",
    slug: "horizon-lines",
    artistName: "Avery Cole",
    description: "Patient strings and a wide-screen lift built for the final scene.",
    bpm: 88,
    musicalKey: "C minor",
    genre: "Cinematic",
    mood: "Expansive",
    tags: ["orchestral", "ambient", "trailer"],
    durationSeconds: 146,
    previewUrl: null,
    leasePriceCents: 2000,
    exclusivePriceCents: 20000,
    currency: "USD",
    status: "available",
  },
  {
    id: "trk_turning_pages",
    title: "Turning Pages",
    slug: "turning-pages",
    artistName: "Avery Cole",
    description: "Close-mic acoustic warmth with a hopeful, human pulse.",
    bpm: 112,
    musicalKey: "G major",
    genre: "Indie Folk",
    mood: "Hopeful",
    tags: ["acoustic", "organic", "storytelling"],
    durationSeconds: 191,
    previewUrl: null,
    leasePriceCents: 2000,
    exclusivePriceCents: 20000,
    currency: "USD",
    status: "available",
  },
  {
    id: "trk_midnight_drive",
    title: "Midnight Drive",
    slug: "midnight-drive",
    artistName: "Avery Cole",
    description: "Low-slung electronic soul for neon roads and quiet confidence.",
    bpm: 96,
    musicalKey: "A minor",
    genre: "Electronic",
    mood: "Nocturnal",
    tags: ["downtempo", "soul", "night"],
    durationSeconds: 178,
    previewUrl: null,
    leasePriceCents: 2000,
    exclusivePriceCents: 20000,
    currency: "USD",
    status: "sold_exclusive",
  },
  {
    id: "trk_copper_sky",
    title: "Copper Sky",
    slug: "copper-sky",
    artistName: "Avery Cole",
    description: "Dusty drums and electric guitar with a confident southern stride.",
    bpm: 104,
    musicalKey: "D major",
    genre: "Americana",
    mood: "Grounded",
    tags: ["guitar", "roots", "road"],
    durationSeconds: 164,
    previewUrl: null,
    leasePriceCents: 2000,
    exclusivePriceCents: 20000,
    currency: "USD",
    status: "available",
  },
];
