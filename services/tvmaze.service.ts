// services/tvmaze.service.ts
const TVMAZE_BASE_URL = "https://api.tvmaze.com";

type TVMazeShow = {
  id: number;
  name: string;
  summary: string | null;
  image: {
    medium: string | null;
    original: string | null;
  } | null;
  rating: {
    average: number | null;
  };
  premiered: string | null;
  genres: string[];
};

export type Movie = {
  id: number;
  title: string;
  overview: string;
  posterUrl: string | null;
  backdropUrl: string | null;
  rating: number;
  year: string;
  genres: string[];
};

function mapShowToMovie(show: TVMazeShow): Movie {
  const year = show.premiered ? show.premiered.slice(0, 4) : "—";
  const overview =
    (show.summary || "")
      .replace(/<[^>]+>/g, "")
      .trim() || "No description available.";

  const poster = show.image?.original || show.image?.medium || null;

  return {
    id: show.id,
    title: show.name,
    overview,
    posterUrl: poster,
    backdropUrl: poster,
    rating: show.rating.average ?? 0,
    year,
    genres: show.genres,
  };
}

export async function fetchAllShows(): Promise<Movie[]> {
  const res = await fetch(`${TVMAZE_BASE_URL}/shows?page=0`);
  if (!res.ok) {
    throw new Error(`TVMaze error: ${res.status} ${res.statusText}`);
  }
  const data = (await res.json()) as TVMazeShow[];
  return data.map(mapShowToMovie);
}

// NEW: fetch single show by id (for detail page)
export async function fetchShowById(id: string | number): Promise<Movie | null> {
  const res = await fetch(`${TVMAZE_BASE_URL}/shows/${id}`);
  if (!res.ok) {
    return null;
  }
  const data = (await res.json()) as TVMazeShow;
  return mapShowToMovie(data);
}
