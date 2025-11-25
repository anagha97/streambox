// components/movies/MovieRow.tsx
import React, { useRef } from "react";
import type { Movie } from "@/services/tvmaze.service";

type Props = {
  title: string;
  movies: Movie[];
  myListIds: number[];
  onToggleList: (movie: Movie) => void;
  onOpenDetail: (movie: Movie) => void;
  // Optional: percentage watched per movie (0–1) for "Continue Watching"
  progressMap?: Record<number, number>;
};

const MovieRow: React.FC<Props> = ({
  title,
  movies,
  myListIds,
  onToggleList,
  onOpenDetail,
  progressMap,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  if (!movies || movies.length === 0) return null;

  const scroll = (direction: "left" | "right") => {
    const container = scrollRef.current;
    if (!container) return;
    const amount = container.clientWidth * 0.9;
    container.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative space-y-2 md:space-y-3">
      {/* Row header */}
      <div className="flex items-center justify-between px-1 md:px-1.5">
        <h2 className="text-sm font-semibold text-zinc-100 md:text-base">
          {title}
        </h2>
      </div>

      {/* Rail + arrows */}
      <div className="relative group">
        {/* Left arrow */}
        <button
          type="button"
          onClick={() => scroll("left")}
          className="
            absolute left-2 top-1/2 z-20 -translate-y-1/2
            hidden md:flex
            h-9 w-9 items-center justify-center rounded-full
            bg-black/70 text-zinc-200 shadow-lg ring-1 ring-zinc-800/70 backdrop-blur-md
            opacity-0 group-hover:opacity-100
            transition-all duration-200
            hover:bg-black hover:text-white hover:scale-105
            cursor-pointer
          "
          aria-label="Scroll left"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M15 6L9 12L15 18" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Right arrow */}
        <button
          type="button"
          onClick={() => scroll("right")}
          className="
            absolute right-2 top-1/2 z-20 -translate-y-1/2
            hidden md:flex
            h-9 w-9 items-center justify-center rounded-full
            bg-black/70 text-zinc-200 shadow-lg ring-1 ring-zinc-800/70 backdrop-blur-md
            opacity-0 group-hover:opacity-100
            transition-all duration-200
            hover:bg-black hover:text-white hover:scale-105
            cursor-pointer
          "
          aria-label="Scroll right"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M9 6L15 12L9 18" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-black to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-black to-transparent" />

        {/* Scroll rail */}
        <div
          ref={scrollRef}
          className="
            scrollbar-hide
            flex gap-3 overflow-x-auto scroll-smooth
            px-2 pb-3
            md:gap-4 md:px-4 md:pb-4
          "
        >
          {movies.map((movie) => {
            const isInList = myListIds.includes(movie.id);

            const hasPoster = !!movie.posterUrl;
            const imageSrc =
              movie.posterUrl || movie.backdropUrl || "/placeholder.png";

            const imageClass = `
              h-full w-full object-cover
              transition-transform duration-500
              group-hover/card:scale-110
              ${hasPoster ? "object-top" : ""}
            `;

            const rawProgress =
              progressMap && typeof progressMap[movie.id] === "number"
                ? progressMap[movie.id]
                : undefined;
            const clampedProgress =
              rawProgress !== undefined
                ? Math.max(0.05, Math.min(rawProgress, 0.98))
                : undefined;

            return (
              <div
                key={movie.id}
                role="button"
                onClick={() => onOpenDetail(movie)}
                className="
                  group/card relative flex-shrink-0 cursor-pointer
                  w-[220px] aspect-[16/9]
                  sm:w-[260px]
                  md:w-[300px]
                  lg:w-[340px]
                  overflow-hidden rounded-xl bg-zinc-900
                  border border-zinc-800/80
                  transition-all duration-300
                  hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/70
                "
              >
                {/* Hover border */}
                <div
                  className="
                    pointer-events-none absolute inset-0 rounded-xl
                    border border-white/70
                    opacity-0 transition-opacity duration-200
                    group-hover/card:opacity-100
                  "
                />

                {/* Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageSrc} alt={movie.title} className={imageClass} />

                {/* Bottom gradient */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />

                {/* Center play on hover */}
                <div
                  className="
                    pointer-events-none absolute inset-0 flex items-center justify-center
                    opacity-0 transition-opacity duration-300
                    group-hover/card:opacity-100
                  "
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-black shadow-lg">
                    <span className="ml-0.5 text-sm font-semibold">▶</span>
                  </div>
                </div>

                {/* Info + progress */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 px-2 pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      {/* Title + rating */}
                      <div className="flex items-center gap-1.5">
                        <p className="line-clamp-1 text-xs font-semibold text-zinc-50">
                          {movie.title}
                        </p>
                        {movie.rating > 0 && (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-amber-300">
                            <svg
                              className="h-3 w-3"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.788 1.402 8.168L12 18.896l-7.336 3.87 1.402-8.168L.132 9.21l8.2-1.192z" />
                            </svg>
                            {movie.rating.toFixed(1)}
                          </span>
                        )}
                      </div>
                      {movie.genres && movie.genres.length > 0 && (
                        <p className="mt-0.5 line-clamp-1 text-[10px] text-zinc-400">
                          {movie.genres.slice(0, 2).join(" • ")}
                        </p>
                      )}
                    </div>

                    {/* My List button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleList(movie);
                      }}
                      className={`
                        pointer-events-auto flex h-7 w-7 flex-shrink-0 items-center justify-center
                        rounded-full text-[11px] font-bold transition-all
                        ${
                          isInList
                            ? "bg-emerald-500 text-black hover:bg-emerald-400"
                            : "bg-black/80 text-white hover:bg-white hover:text-black"
                        }
                      `}
                      aria-label={
                        isInList ? "Remove from My List" : "Add to My List"
                      }
                    >
                      {isInList ? "✓" : "+"}
                    </button>
                  </div>

                  {/* Progress bar (for Continue Watching) */}
                  {clampedProgress !== undefined && (
                    <div className="mt-1.5">
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className="h-full rounded-full bg-red-600"
                          style={{ width: `${clampedProgress * 100}%` }}
                        />
                      </div>
                      <p className="mt-0.5 text-[10px] text-zinc-400">
                        Continue watching
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MovieRow;
