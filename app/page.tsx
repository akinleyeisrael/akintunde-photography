import Nav from "./components/Nav";
import Hero from "./components/Hero";
import StorySection from "./components/StorySection";
import About from "./components/About";

export default function Home() {
  return (
    <main className="relative w-full">
      <Nav />
      {/* <Hero /> */}

      <StorySection
        title="Stolen Ground"
        location="Pará, Brazil"
        year="2023"
        align="right"
        background="radial-gradient(130% 100% at 70% 30%, #7a4a2e 0%, #4a2c19 55%, #241409 100%)"
        texture="repeating-linear-gradient(115deg, rgba(0,0,0,0.15) 0 3px, transparent 3px 22px)"
      />

      <StorySection
        title="The Last River Keepers"
        location="Putumayo, Colombia"
        year="2022"
        align="left"
        background="radial-gradient(120% 100% at 25% 20%, #2f5a63 0%, #1c3a40 55%, #0e1e22 100%)"
        texture="repeating-radial-gradient(circle at 30% 40%, rgba(210,230,225,0.12) 0 2px, transparent 3px 18px)"
      />

      <StorySection
        title="Ashes and Seed"
        location="Beni, Bolivia"
        year="2024"
        align="right"
        background="radial-gradient(130% 100% at 75% 25%, #5a3a2a 0%, #331f14 50%, #170d08 100%)"
        texture="repeating-linear-gradient(20deg, rgba(0,0,0,0.2) 0 2px, transparent 2px 16px)"
      />

      <About />
    </main>
  );
}
