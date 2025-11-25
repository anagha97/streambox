// pages/films.tsx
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

export default function FilmsPage({ allShows }: Props) {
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

  const topRated = [...safeShows]
    .filter((m) => m.rating > 0)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 30);

  const bingeWorthy = safeShows.slice(20, 50);

  const actionish = safeShows.filter((m) =>
    m.genres.some((g) =>
      ["action", "thriller", "adventure"].some((k) =>
        g.toLowerCase().includes(k)
      )
    )
  );

  const rows = useMemo(
    () => [
      { title: "Top Rated Films", items: topRated },
      { title: "Binge-worthy Picks", items: bingeWorthy },
      { title: "Action & Thrillers", items: actionish.slice(0, 30) },
      { title: "My List (this page)", items: myList },
    ],
    [topRated, bingeWorthy, actionish, myList]
  );

  return (
    <>
      <Head>
        <title>Films • Streambox</title>
      </Head>
      <main className="min-h-screen bg-black text-white pt-16 pb-10 md:pt-20 md:pb-14">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="pt-2 md:pt-3 animate-in fade-in slide-in-from-left-2 duration-300">
            <h1 className="text-2xl font-bold md:text-3xl">Films</h1>
            <p className="mt-2 text-sm text-zinc-400">
              Feature-length picks, top rated titles and action-packed stories.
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
