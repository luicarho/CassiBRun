export interface Track {
  artistName: string;
  trackName: string;
  artworkUrl100: string;
  previewUrl: string;
}

export const searchTrack = async (song: string, artist: string): Promise<Track | null> => {
  const searchTerm = encodeURIComponent(`${song} ${artist}`);
  const url = `https://itunes.apple.com/search?term=${searchTerm}&entity=song&limit=1&country=BR`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error('Failed to fetch from iTunes API');
    }
    const data = await response.json();
    if (data.resultCount > 0) {
      return data.results[0] as Track;
    }
    return null;
  } catch (error) {
    console.error("Error searching for track:", error);
    throw new Error("Não foi possível buscar a música. Tente novamente.");
  }
};
