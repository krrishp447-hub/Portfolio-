import { About } from "@/components/About";
import { Archive } from "@/components/Archive";
import { Brain } from "@/components/Brain";
import { Build } from "@/components/Build";
import { Contact } from "@/components/Contact";
import { CustomCursor } from "@/components/CustomCursor";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { Now } from "@/components/Now";
import { Petals } from "@/components/Petals";
import { Poster } from "@/components/Poster";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Stats } from "@/components/Stats";
import { Work } from "@/components/Work";

export default function Page() {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Navigation />
      <Petals />

      <main id="main">
        {/* Land, see the work, believe it, then everything for the curious. */}
        <Poster />
        <Work />
        <Stats />
        <About />
        <Build />
        <Archive />
        <Brain />
        <Now />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
