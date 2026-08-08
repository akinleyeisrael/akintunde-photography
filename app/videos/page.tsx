import Nav from "../components/Nav";
import VideoGrid from "../components/VideoGrid";
import { getChannelVideos } from "../lib/youtube";

export const revalidate = 3600; // re-check YouTube for new uploads every hour

export default async function VideosPage() {
  let videos: Awaited<ReturnType<typeof getChannelVideos>> = [];
  let error: string | null = null;

  try {
    videos = await getChannelVideos();
  } catch (e) {
    error = e instanceof Error ? e.message : "Something went wrong.";
  }

  return (
    <main className="min-h-screen bg-black">
      <Nav />

      <section className="mx-auto max-w-6xl px-6 pb-28 pt-32 md:px-10 md:pt-40">
        <header className="mb-16 border-b border-bone/10 pb-8">
          <p className="text-[11px] uppercase tracking-[0.3em] text-bone/40">
            Motion
          </p>
          <h1 className="mt-3 font-display text-4xl text-bone md:text-5xl">
            Video
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-bone/50">
            Field footage, behind-the-scenes, and short documentaries — pulled
            automatically from the YouTube channel.
          </p>
        </header>

        {error ? (
          <div className="rounded border border-bone/10 bg-bone/5 px-6 py-10 text-center">
            <p className="text-sm text-bone/60">
              Videos couldn&apos;t be loaded right now.
            </p>
            <p className="mt-1 text-xs text-bone/30">{error}</p>
          </div>
        ) : (
          <VideoGrid videos={videos} />
        )}
      </section>
    </main>
  );
}
