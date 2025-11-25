// components/home/HomePage.tsx
import React, { useMemo, useState } from "react";
import { useRouter } from "next/router";
import type { Movie } from "@/services/tvmaze.service";
import MovieRow from "@/components/movies/MovieRow";
import AIAssistant from "@/components/ai/AIAssistant";
import Hero from "./Hero";

type Props = {
  allShows: Movie[];
};

type Row = {
  title: string;
  items: Movie[];
  progressMap?: Record<number, number>;
};

const HomePage: React.FC<Props> = ({ allShows }) => {
  const router = useRouter();
  const [myList, setMyList] = useState<Movie[]>([]);
  const [highlighted, setHighlighted] = useState<Movie[] | null>(null);

  const safeShows = Array.isArray(allShows) ? allShows : [];
  const hero = safeShows.length > 0 ? safeShows[0] : null;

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

  const trending = safeShows.slice(0, 20);
  const continueWatching = safeShows.slice(20, 40);
  const newReleases = safeShows.slice(40, 60);

  // 🔹 Fake progress for Continue Watching row (0.3–0.85)
  const continueProgress = useMemo(() => {
    const map: Record<number, number> = {};
    continueWatching.forEach((m, idx) => {
      const base = 0.3;
      const step = 0.15;
      const value = base + (idx % 4) * step; // 0.3, 0.45, 0.6, 0.75...
      map[m.id] = Math.min(0.85, value);
    });
    return map;
  }, [continueWatching]);

  const rows: Row[] = useMemo(
    () =>
      [
        { title: "Trending Now", items: trending },
        {
          title: "Continue Watching",
          items: continueWatching,
          progressMap: continueProgress,
        },
        { title: "New Releases", items: newReleases },
        { title: "My List", items: myList },
        highlighted && {
          title: "AI Picks For You",
          items: highlighted,
        },
      ].filter((row): row is Row => !!row && row.items.length > 0),
    [trending, continueWatching, newReleases, myList, highlighted, continueProgress]
  );

  return (
    <div className="min-h-screen bg-black text-white">
      <main className="min-h-screen bg-black pt-16 pb-8 md:pt-20 md:pb-10">
        <div className="w-full px-2 md:px-4 lg:px-6">
          {hero && (
            <div className="mb-4 md:mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <Hero
                hero={hero}
                isInList={myListIds.includes(hero.id)}
                onToggleList={() => handleToggleList(hero)}
                onOpenDetail={() => handleOpenDetail(hero)}
              />
            </div>
          )}

          <div className="space-y-5 md:space-y-7 animate-in fade-in-50 slide-in-from-bottom-1 duration-500">
            {rows.map((row, idx) => (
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
                  progressMap={row.progressMap}
                />
              </div>
            ))}
          </div>
        </div>
      </main>

      <AIAssistant
        catalogue={safeShows}
        onHighlight={(suggested) => setHighlighted(suggested)}
      />
    </div>
  );
};

export default HomePage;
