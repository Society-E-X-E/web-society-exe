import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

// sections
import Hero from "./hero";
import Purpose from "./purpose";
import Services from "./services";
import VideoIntro from "./video-intro";
import Feature from "./feature";
import MobileConvenience from "./mobile-convenience";
import Principles from "./testimonials";
import Faqs from "./faqs";

export default function Campaign() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-full bg-[#22D3EE] px-5 py-3 font-semibold text-[#090D13] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Purpose />
        <Services />
        <VideoIntro />
        <Feature />
        <MobileConvenience />
        <Principles />
        <Faqs />
      </main>
      <Footer />
    </>
  );
}
