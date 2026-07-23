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
        image="https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Cleared and eroded rainforest land seen from above"
      />

      <StorySection
        title="The Last River Keepers"
        location="Putumayo, Colombia"
        year="2022"
        align="left"
        image="https://images.unsplash.com/photo-1516214104703-d870798883c5?auto=format&fit=crop&w=1800&q=80"
        imageAlt="A river winding through dense rainforest"
      />

      <StorySection
        title="Ashes and Seed"
        location="Beni, Bolivia"
        year="2024"
        align="right"
        image="https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?auto=format&fit=crop&w=1800&q=80"
        imageAlt="Smoke rising over a burned forest landscape"
      />

      <About />
    </main>
  );
}
