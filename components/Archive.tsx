import { CassettePlayer } from "./CassettePlayer";
import { Writing } from "./Writing";

/** The deep shelf: writing and audio, for people who are already interested. */
export function Archive() {
  return (
    <section id="archive" className="scroll-mt-16 px-5 py-20 sm:px-6 sm:py-28 md:px-12 md:py-40">
      <Writing />
      <CassettePlayer />
    </section>
  );
}
