import type { LicenseType, Track } from "./tracks";

export function filterTracks(
  catalog: Track[],
  query: string,
  genre: string,
): Track[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return catalog.filter((track) => {
    const matchesGenre = genre === "all" || track.genre === genre;
    const searchableText = [
      track.title,
      track.artistName,
      track.genre,
      track.mood,
      ...track.tags,
    ]
      .join(" ")
      .toLocaleLowerCase();

    return matchesGenre && searchableText.includes(normalizedQuery);
  });
}

export function canPurchase(track: Track, licenseType: LicenseType): boolean {
  void licenseType;
  return track.status === "available";
}
