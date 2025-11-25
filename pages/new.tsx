// pages/new.tsx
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

function numericYear(y: any): number {
  if (y == null) return 0;
  if (typeof y === "number") return y;
  const n = parseInt(String(y), 10);
  return isNaN(n) ? 0 : n;
}

export default function NewAndPopularPage({ allShows }: Props) {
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

  const sortedByYear = [...safeShows].sort(
    (a, b) => numericYear(b.year) - numericYear(a.year)
  );

  const newest = sortedByYear.slice(0, 30);
  const popular = [...safeShows]
    .filter((m) => m.rating > 0)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 30);

  const newAndHighlyRated = sortedByYear
    .filter((m) => m.rating >= 7)
    .slice(0, 30);

  const rows = useMemo(
    () => [
      { title: "New on Streambox", items: newest },
      { title: "Popular Right Now", items: popular },
      { title: "New & Highly Rated", items: newAndHighlyRated },
      { title: "My List (this page)", items: myList },
    ],
    [newest, popular, newAndHighlyRated, myList]
  );

  return (
    <>
      <Head>
        <title>New &amp; Popular • Streambox</title>
      </Head>
      <main className="min-h-screen bg-black text-white pt-16 pb-10 md:pt-20 md:pb-14">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="pt-2 md:pt-3 animate-in fade-in slide-in-from-left-2 duration-300">
            <h1 className="text-2xl font-bold md:text-3xl">
              New &amp; Popular
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              The freshest and most popular titles in the catalogue.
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
