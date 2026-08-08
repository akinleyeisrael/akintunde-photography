import Carousel from "../components/Carousel";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-black px-4 py-16">
      <div className="text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-100">
          Publications
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Swipe, click the arrows, or use ← / → to navigate
        </p>
      </div>
      <Carousel />
    </main>
  );
}
