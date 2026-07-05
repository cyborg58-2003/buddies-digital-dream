import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { Story } from "./Story";
import { Products } from "./Products";
import { Features } from "./Features";
import { BestSellers } from "./BestSellers";
import { Gallery } from "./Gallery";
import { Reviews } from "./Reviews";
import { Visit } from "./Visit";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { ScrollProgress } from "./ScrollProgress";

export default function BuddiesHome() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Products />
        <Features />
        <BestSellers />
        <Gallery />
        <Reviews />
        <Visit />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}