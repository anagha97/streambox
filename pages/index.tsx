// pages/index.tsx
import Head from "next/head";
import HomePage from "@/components/home/HomePage";
import { fetchAllShows, type Movie } from "@/services/tvmaze.service";

type HomeProps = {
  allShows: Movie[];
};

export default function Home({ allShows }: HomeProps) {
  return (
    <>
      <Head>
        <title>Streambox • Watch TV Shows & Movies</title>
        <meta name="description" content="Stream your favorite TV shows and movies" />
      </Head>
      <HomePage allShows={allShows} />
    </>
  );
}

export async function getServerSideProps() {
  try {
    const allShows = await fetchAllShows();
    return { props: { allShows } };
  } catch (error) {
    console.error("Error fetching TVMaze data:", error);
    return { props: { allShows: [] } };
  }
}