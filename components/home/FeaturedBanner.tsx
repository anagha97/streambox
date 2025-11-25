// components/home/FeaturedBanner.tsx
import React from "react";
import type { Movie } from "@/services/tvmaze.service";

type Props = {
  movie: Movie;
  isInList: boolean;
  onToggleList: () => void;
  onOpenDetail: () => void;
};

const FeaturedBanner: React.FC<Props> = ({
  movie,
  isInList,
  onToggleList,
  onOpenDetail,
}) => {
  return (
    <section className="relative mb-8 h-[50vh] w-full overflow-hidden md:mb-10 md:h-[55vh]">
      {/* Background Image */}
      <div className="absolute inset-0">
        {movie.backdropUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={movie.backdropUrl}
            alt={movie.title}
            className="h-full w-full object-cover"
          />
        )}
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-end pb-10 md:pb-14">
        <div className="w-full px-6 md:px-12 lg:px-16">
          <div className="max-w-2xl space-y-3 md:space-y-4">
            {/* Title */}
            <h1 className="text-3xl font-black leading-tight text-white drop-shadow-2xl md:text-4xl lg:text-5xl">
              {movie.title}
            </h1>

            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-2 text-sm">
              {/* Rating */}
              <div className="flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-1 backdrop-blur-sm ring-1 ring-amber-500/30">
                <span className="text-xs text-amber-400">★</span>
                <span className="text-xs font-bold text-amber-300">
                  {movie.rating.toFixed(1)}
                </span>
              </div>

              {/* Year */}
              <span className="text-sm font-semibold text-white">
                {movie.year}
              </span>

              {/* Genres */}
              {movie.genres.length > 0 && (
                <>
                  {movie.genres.slice(0, 3).map((genre, idx) => (
                    <React.Fragment key={genre}>
                      <span className="text-zinc-500">•</span>
                      <span className="text-sm text-zinc-300">{genre}</span>
                    </React.Fragment>
                  ))}
                </>
              )}
            </div>

            {/* Overview */}
            <p className="line-clamp-2 max-w-lg text-sm leading-relaxed text-zinc-200 drop-shadow-lg md:text-base">
              {movie.overview}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-2 pt-1 md:gap-3">
              <button
                onClick={onOpenDetail}
                className="group flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-bold text-black shadow-lg transition-all duration-200 hover:bg-zinc-200 active:scale-95 md:px-6 md:py-3"
              >
                <svg
                  className="h-4 w-4 transition-transform group-hover:scale-110 md:h-5 md:w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
                <span>Play</span>
              </button>

              <button
                onClick={onToggleList}
                className={`flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold backdrop-blur-sm transition-all duration-200 active:scale-95 md:px-6 md:py-3 ${
                  isInList
                    ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40 hover:bg-emerald-500/30"
                    : "bg-white/20 text-white ring-1 ring-white/30 hover:bg-white/30"
                }`}
              >
                <span className="text-base">{isInList ? "✓" : "+"}</span>
                <span>My List</span>
              </button>

              <button
                onClick={onOpenDetail}
                className="flex items-center gap-2 rounded-md bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm ring-1 ring-white/20 transition-all hover:bg-white/20 active:scale-95 md:px-6 md:py-3"
              >
                <svg
                  className="h-4 w-4 md:h-5 md:w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>More Info</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default FeaturedBanner;