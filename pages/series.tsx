// pages/series.tsx
import Head from "next/head";
import { useRouter } from "next/router";
import { useState, useMemo } from "react";
import type { GetServerSideProps } from "next";
import type { Movie } from "@/services/tvmaze.service";
import { fetchAllShows } from "@/services/tvmaze.service";
import MovieRow from "@/components/movies/MovieRow";

type Props = {
  allShows: Movie[];
};

export default function SeriesPage({ allShows }: Props) {
  const router = useRouter();
  const [myList, setMyList] = useState<Movie[]>([]);

  const safeShows = Array.isArray(allShows) ? allShows : [];
  const myListIds = myList.map((m) => m.id);

  const handleToggleList = (movie: Movie) => {
    setMyList((prev) =>
      prev.some((m) => m.id === movie.id)
        ? prev.filter((m) => m.id !== movie.id)
        : [...prev, movie]
    );
  };

  const handleOpenDetail = (movie: Movie) => {
    router.push(`/title/${movie.id}`);
  };

  const dramas = safeShows.filter((m) =>
    m.genres.some((g) => g.toLowerCase().includes("drama"))
  );
  const scifi = safeShows.filter((m) =>
    m.genres.some((g) => g.toLowerCase().includes("science-fiction"))
  );
  const crime = safeShows.filter((m) =>
    m.genres.some((g) => g.toLowerCase().includes("crime"))
  );
  const fantasy = safeShows.filter((m) =>
    m.genres.some((g) => g.toLowerCase().includes("fantasy"))
  );

  const rows = useMemo(
    () => [
      { title: "Drama Series", items: dramas.slice(0, 20) },
      { title: "Sci-Fi & Fantasy", items: scifi.slice(0, 20) },
      { title: "Crime & Mystery", items: crime.slice(0, 20) },
      { title: "Fantasy Worlds", items: fantasy.slice(0, 20) },
      { title: "My List (this page)", items: myList },
    ],
    [dramas, scifi, crime, fantasy, myList]
  );

  return (
    <>
      <Head>
        <title>Series • Streambox</title>
      </Head>
      <main className="min-h-screen bg-black text-white pt-16 pb-8 md:pt-20 md:pb-10">
        <div className="w-full px-2 md:px-4 lg:px-6">
          <div className="pt-2 md:pt-3 animate-in fade-in slide-in-from-left-2 duration-300">
            <h1 className="text-2xl font-bold md:text-3xl">Series</h1>
            <p className="mt-2 text-sm text-zinc-400">
              Explore drama, sci-fi, crime and fantasy series.
            </p>
          </div>

          <div className="mt-5 space-y-5 md:mt-6 md:space-y-7">
            {rows.map(
              (row, idx) =>
                row.items.length > 0 && (
                  <div
                    key={row.title}
                    className="animate-in fade-in-50 slide-in-from-bottom-1"
                    style={{ animationDelay: `${idx * 60}ms` }}
                  >
                    <MovieRow
                      title={row.title}
                      movies={row.items}
                      myListIds={myListIds}
                      onToggleList={handleToggleList}
                      onOpenDetail={handleOpenDetail}
                    />
                  </div>
                )
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async () => {
  const allShows = await fetchAllShows();
  return {
    props: { allShows },
  };
};
