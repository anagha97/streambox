// components/home/Hero.tsx
import React from "react";
import type { Movie } from "@/services/tvmaze.service";

type Props = {
  hero: Movie | null;
  isInList: boolean;
  onToggleList: () => void;
  onOpenDetail: () => void;
};

const Hero: React.FC<Props> = ({ hero, isInList, onToggleList, onOpenDetail }) => {
  if (!hero) return null;

  return (
    <section className="relative mb-4 h-[40vh] w-full overflow-hidden bg-black md:mb-6 md:h-[50vh]">
      {/* Background Image with Gradient Overlays */}
      <div className="absolute inset-0">
        {hero.backdropUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={hero.backdropUrl}
            alt={hero.title}
            className="h-full w-full object-cover object-top"
          />
        )}
        {/* Multi-layer gradient for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex h-full items-end pb-8 md:pb-12">
        <div className="w-full px-4 md:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl space-y-2.5 md:space-y-3">
              {/* Trending Badge */}
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-md ring-1 ring-white/20">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
                </span>
                <span className="text-xs font-semibold uppercase tracking-wide text-white">
                  Now Trending
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl font-black leading-tight text-white drop-shadow-2xl sm:text-4xl md:text-5xl">
                {hero.title}
              </h1>

              {/* Metadata Row */}
              <div className="flex flex-wrap items-center gap-2 text-sm">
                {/* Rating */}
                <div className="flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-0.5 backdrop-blur-sm ring-1 ring-amber-500/30">
                  <span className="text-amber-400 text-xs">★</span>
                  <span className="text-xs font-bold text-amber-300">
                    {hero.rating.toFixed(1)}
                  </span>
                </div>

                {/* Year */}
                <span className="text-xs font-semibold text-white md:text-sm">{hero.year}</span>

                {/* Genres */}
                {hero.genres.length > 0 && (
                  <>
                    {hero.genres.slice(0, 3).map((genre, idx) => (
                      <React.Fragment key={genre}>
                        <span className="text-zinc-500 text-xs">•</span>
                        <span className="text-xs text-zinc-300 md:text-sm">{genre}</span>
                      </React.Fragment>
                    ))}
                  </>
                )}
              </div>

              {/* Overview */}
              <p className="line-clamp-2 max-w-lg text-xs leading-relaxed text-zinc-200 drop-shadow-lg md:text-sm md:line-clamp-3">
                {hero.overview}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 pt-0.5 md:gap-2.5">
                <button
                  onClick={onOpenDetail}
                  className="group flex items-center gap-1.5 rounded-md bg-white px-4 py-2 text-xs font-bold text-black 
                             shadow-xl transition-all duration-200 hover:bg-zinc-200 active:scale-95 md:px-5 md:py-2.5 md:text-sm"
                >
                  <span className="text-sm transition-transform group-hover:scale-110">▶</span>
                  <span>Play Now</span>
                </button>

                <button
                  onClick={onToggleList}
                  className={`flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold backdrop-blur-sm 
                             transition-all duration-200 active:scale-95 md:px-5 md:py-2.5 md:text-sm
                             ${
                               isInList
                                 ? "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40 hover:bg-emerald-500/30"
                                 : "bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/20"
                             }`}
                >
                  <span className="text-sm">{isInList ? "✓" : "+"}</span>
                  <span>{isInList ? "In My List" : "My List"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade for smooth transition to content */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />
    </section>
  );
};

export default Hero;