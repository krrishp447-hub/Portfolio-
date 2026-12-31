/**
 * SELECTED WORK: the browser at the top of the Work section, grouped by client.
 *
 * To add a piece, paste one line into that client's `items`:
 *
 *   { title: "Name of the piece", url: "https://..." },
 *
 * The link decides the rest:
 *   YouTube link    cover fetched for you, plays right on the page
 *   any other link  opens it; give it an `image` cover from public/work
 *   video + image   your own .mp4 with its cover, plays large on the page
 *   image, no url   opens large
 *
 * To add a client, copy a whole { name, about, shape, items } block. `shape` is
 * "tall" for vertical video and "wide" for everything else; one shape per client
 * is what keeps the grid tidy. The first client is the one open on arrival.
 *
 * Run `npm run check:work` to catch a mistyped link or a missing file.
 */
export type ShowcaseItem = { title: string } & (
  | { url: string; image?: string; video?: undefined }
  | { url?: undefined; image: string; video?: string }
);

export type ShowcaseGroup = {
  name: string;
  about: string;
  shape: "tall" | "wide";
  /** The client's own page, linked under their pieces. */
  link?: { label: string; href: string };
  items: ShowcaseItem[];
};

export const showcase: ShowcaseGroup[] = [
  {
    name: "HEED India",
    about: "Social media (Instagram, LinkedIn), email marketing and website management",
    shape: "tall",
    link: { label: "@heedindia.ngo on Instagram", href: "https://www.instagram.com/heedindia.ngo/" },
    items: [
      { title: "Deepa Burte, the coach behind the team", url: "https://www.instagram.com/reel/DeRhXj9sbsW/", image: "/work/heed-india/deepa-burte.jpg" },
      { title: "Drusti Kombekar, beyond the game", url: "https://www.instagram.com/reel/DeHexb9BHX9/", image: "/work/heed-india/drusti-kombekar.jpg" },
      { title: "Shalaka Bhardekar, finding kabaddi", url: "https://www.instagram.com/reel/Dd9TzcNxkk2/", image: "/work/heed-india/shalaka-bhardekar.jpg" },
    ],
  },
  {
    name: "Gen S Life",
    about: "Brand films and event promos",
    shape: "tall",
    items: [
      { title: "Yoga film", video: "/work/gen-s-life/film-yoga.mp4", image: "/work/gen-s-life/film-yoga.jpg" },
      { title: "Family SOS film", video: "/work/gen-s-life/film-family-sos.mp4", image: "/work/gen-s-life/film-family-sos.jpg" },
      { title: "Ambulance film", video: "/work/gen-s-life/film-ambulance.mp4", image: "/work/gen-s-life/film-ambulance.jpg" },
      { title: "Funtakshari promo", video: "/work/gen-s-life/promo-funtakshari.mp4", image: "/work/gen-s-life/promo-funtakshari.jpg" },
      { title: "Karaoke promo", video: "/work/gen-s-life/promo-karaoke.mp4", image: "/work/gen-s-life/promo-karaoke.jpg" },
      { title: "Dance Fitness promo", video: "/work/gen-s-life/promo-dance-fitness.mp4", image: "/work/gen-s-life/promo-dance-fitness.jpg" },
      { title: "Kitabi promo", video: "/work/gen-s-life/promo-kitabi.mp4", image: "/work/gen-s-life/promo-kitabi.jpg" },
      { title: "Weekend Adda promo", video: "/work/gen-s-life/promo-weekend-adda.mp4", image: "/work/gen-s-life/promo-weekend-adda.jpg" },
    ],
  },
  {
    name: "Ek Sur",
    about: "The channel's most viewed videos",
    shape: "wide",
    link: { label: "@Ek_Sur on YouTube", href: "https://www.youtube.com/@Ek_Sur" },
    // Most viewed first, as of December 2026.
    items: [
      { title: "Chadta Suraj Dheere Dheere", url: "https://www.youtube.com/watch?v=KlHZmZKn1kU" },
      { title: "Aye Hai Sabke Baapa", url: "https://www.youtube.com/watch?v=mBlA7ydGDh4" },
      { title: "Jago Jago Hare Tripurari", url: "https://www.youtube.com/watch?v=7j3TF78ApCs" },
      { title: "Payoji Maine Ram Ratan Dhan Payo", url: "https://www.youtube.com/watch?v=Td6CCLTNr4E" },
      { title: "Saas Saas Simro Gobind", url: "https://www.youtube.com/watch?v=ZvurR_GX3EQ" },
      { title: "Anandmayi Chaitanyamayi, one-hour loop", url: "https://www.youtube.com/watch?v=Z7_mr5QORgE" },
    ],
  },
  {
    name: "ACES Football League",
    about: "Partner and community reels",
    shape: "wide",
    items: [
      { title: "With the kids of Umang Foundation Trust", url: "https://www.instagram.com/reel/DgUxlOfOqF2/", image: "/work/aces/umang.jpg" },
      { title: "CareSmith, looking after the players", url: "https://www.instagram.com/reel/DhcabYGuqXt/", image: "/work/aces/caresmith.jpg" },
      { title: "Pocari Sweat, a season of hydration", url: "https://www.instagram.com/reel/Dg71hEstvNm/", image: "/work/aces/pocari-sweat.jpg" },
      { title: "Axive, gear made for the game", url: "https://www.instagram.com/reel/DgH5m6yu6nv/", image: "/work/aces/axive.jpg" },
      { title: "UpUrFit, recovery after the whistle", url: "https://www.instagram.com/reel/DelR9q2MTtV/", image: "/work/aces/upurfit.jpg" },
      { title: "ATFUEL, plant-based fuel for match day", url: "https://www.instagram.com/reel/DeyxbgXOXv0/", image: "/work/aces/atfuel-match-day.jpg" },
      { title: "ATFUEL, protein for dessert cravings", url: "https://www.instagram.com/reel/DfCtVFdOslm/", image: "/work/aces/atfuel-dessert.jpg" },
    ],
  },
  {
    name: "TheBoredMonkey",
    about: "Business and creator reels",
    shape: "tall",
    items: [
      { title: "Tanmay Bhat on the real reason behind instant popularity", url: "https://www.instagram.com/p/DVEAIe2iBeg/", image: "/work/theboredmonkey/reel-tanmay-bhat.jpg" },
      { title: "Why the best salespeople get called shameless", url: "https://www.instagram.com/p/DVqmmFnCEH6/", image: "/work/theboredmonkey/reel-shameless.jpg" },
      { title: "Valentine’s Day 2026, the brands that got it right", url: "https://www.instagram.com/reel/DUszWONiKzm/", image: "/work/theboredmonkey/reel-valentines.jpg" },
    ],
  },
  {
    name: "Websites",
    about: "Designed and built",
    shape: "wide",
    items: [
      { title: "Coggi, wellbeing app for kids", url: "https://coggi.vercel.app/", image: "/work/sites/coggi-home.jpg" },
      { title: "AMDHA, health tracker app", url: "https://alphamd.com/amdha/", image: "/work/sites/amdha.jpg" },
      { title: "Legacy 28", url: "https://legacy28.vercel.app/", image: "/work/sites/legacy28-home.jpg" },
      { title: "Rekindle for Men", url: "https://rekindle-for-men-landing.vercel.app/", image: "/work/sites/rekindle-home.jpg" },
    ],
  },
];

export const pieceCount = showcase.reduce((n, g) => n + g.items.length, 0);

export type Kind = "Videos" | "Reels" | "Sites" | "Stills";

/** The video id from any YouTube link shape: watch, youtu.be, shorts, live, embed. */
export function youtubeId(url: string): string | null {
  const m = url.match(
    /^https?:\/\/(?:(?:www|m|music)\.)?(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})/,
  );
  return m ? m[1] : null;
}

export function kindOf(item: ShowcaseItem): Kind {
  if (item.video) return "Videos";
  if (!item.url) return "Stills";
  if (youtubeId(item.url)) return "Videos";
  if (/^https?:\/\/(?:www\.)?instagram\.com\//.test(item.url)) return "Reels";
  return "Sites";
}

/** hqdefault, because it is the largest cover YouTube guarantees for every video. */
export function coverOf(item: ShowcaseItem): string | undefined {
  if (item.image) return item.image;
  const id = item.url ? youtubeId(item.url) : null;
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : undefined;
}
