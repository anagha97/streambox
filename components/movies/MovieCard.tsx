// components/movies/MovieCard.tsx
import React from "react";
import type { Movie } from "@/services/tvmaze.service";

type Props = {
  movie: Movie;
  isInList: boolean;
  onToggleList: (movie: Movie) => void;
  onOpenDetail: (movie: Movie) => void;
  showProgress?: boolean;
};

const MovieCard: React.FC<Props> = ({
  movie,
  isInList,
  onToggleList,
  onOpenDetail,
  showProgress,
}) => {
  // ✅ Prefer poster first (usually has faces), fallback to backdrop
  const poster = movie.posterUrl || movie.backdropUrl;

  return (
    <div className="group relative w-[220px] flex-shrink-0 sm:w-[260px] md:w-[280px] lg:w-[320px]">
      {/* Thumbnail */}
      <div
        className="aspect-[16/9] overflow-hidden rounded-lg bg-zinc-900 shadow-lg shadow-black/60
                   ring-1 ring-zinc-800/70 transition-transform duration-150 group-hover:scale-[1.02]"
        onClick={() => onOpenDetail(movie)}
      >
        {poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster}
            alt={movie.title}
            // ✅ object-top biases the crop upward so faces are visible
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-zinc-400">
            No image
          </div>
        )}
      </div>

      {/* Bottom overlay with title */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 rounded-b-lg bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2 text-xs opacity-0 transition-opacity group-hover:opacity-100">
        <div className="flex items-center justify-between gap-2">
          <span className="line-clamp-1 font-semibold text-zinc-50">
            {movie.title}
          </span>
          <button
            className="pointer-events-auto rounded-full bg-black/70 px-2 py-1 text-[10px] text-zinc-100 ring-1 ring-zinc-600 hover:bg-black"
            onClick={(e) => {
              e.stopPropagation();
              onToggleList(movie);
            }}
          >
            {isInList ? "− List" : "+ List"}
          </button>
        </div>
      </div>

      {/* Progress bar (for Continue Watching row) */}
      {showProgress && (
        <div className="absolute inset-x-0 bottom-0 h-1 rounded-b-lg bg-zinc-700/70">
          <div className="h-full w-1/3 rounded-b-lg bg-red-600" />
        </div>
      )}
    </div>
  );
};

export default MovieCard;
