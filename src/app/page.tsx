import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { LightboxProvider } from "@/components/Lightbox";
import { Works, Watercolour, Artist, Studio, UpClose, Faq, Footer } from "@/components/Sections";
import { Enquire } from "@/components/Enquire";

export default function Home() {
  return (
    <LightboxProvider>
      <a href="#works" className="skip">
        Skip to the works
      </a>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Works />
        <Watercolour />
        <Artist />
        <Studio />
        <UpClose />
        <Faq />
        <Enquire />
      </main>
      <Footer />
    </LightboxProvider>
  );
}
