// pages/title/[id].tsx
import Head from "next/head";
import Link from "next/link";
import type { GetServerSideProps } from "next";
import { fetchShowById, type Movie } from "@/services/tvmaze.service";

type Props = {
  movie: Movie | null;
};

export default function TitlePage({ movie }: Props) {
  if (!movie) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
        <p className="mb-4 text-sm text-zinc-400">Title not found.</p>
        <Link
          href="/"
          className="rounded-full bg-zinc-800 px-4 py-2 text-xs text-zinc-100"
        >
          ← Back to home
        </Link>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{movie.title} • Streambox</title>
      </Head>
      <div className="min-h-screen bg-gradient-to-b from-[#05020b] via-black to-black text-white">
        <header className="border-b border-zinc-900/80 bg-black/70 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          </div>
        </header>

        <main className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10 md:flex-row">
          <div className="w-full md:w-1/3">
            <div className="overflow-hidden rounded-2xl bg-zinc-900 shadow-lg shadow-black/60 ring-1 ring-zinc-800/80">
              {movie.posterUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-64 items-center justify-center text-sm text-zinc-400">
                  No image
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 space-y-5">
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
                {movie.title}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-zinc-300 sm:text-sm">
                <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                  ★ {movie.rating.toFixed(1)} rating
                </span>
                <span>{movie.year}</span>
                {movie.genres.length > 0 && (
                  <span className="text-zinc-400">
                    {movie.genres.join(" • ")}
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-zinc-200 sm:text-[15px]">
              {movie.overview}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black shadow-md shadow-black/40 hover:bg-zinc-100">
                ▶ Play
              </button>
              <button className="inline-flex items-center gap-2 rounded-full border border-zinc-600 bg-zinc-900/80 px-4 py-2.5 text-xs font-semibold text-zinc-100 hover:bg-zinc-800">
                + My List
              </button>
              <Link
                href="/"
                className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-zinc-200"
              >
                ← Back to home
              </Link>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}

export const getServerSideProps: GetServerSideProps<Props> = async (ctx) => {
  const { id } = ctx.params ?? {};
  if (!id || typeof id !== "string") {
    return { props: { movie: null } };
  }

  try {
    const movie = await fetchShowById(id);
    return { props: { movie } };
  } catch {
    return { props: { movie: null } };
  }
};
