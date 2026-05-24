import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Catalogue from "@/components/Catalogue";
import Contributors from "@/components/Contributors";
import Journal from "@/components/Journal";
import Residency from "@/components/Residency";
import Letters from "@/components/Letters";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-grow">
        <Hero />
        <Manifesto />
        <Catalogue />
        <Contributors />
        <Journal />
        <Residency />
        <Letters />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
