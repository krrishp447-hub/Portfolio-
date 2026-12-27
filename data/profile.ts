/**
 * Identity, hero copy, proof numbers, socials.
 *
 * CONTENT RULE: nothing in here is invented. Numbers come from Krish’s résumé.
 * Anything unverified is written as a [BRACKETED PLACEHOLDER] so it is obvious
 * on the page and in the data. Never replace a placeholder with a guess.
 */

export const profile = {
  name: "Krish Patil",
  positioning: "Content × Research × Technology",
  line: "A researcher who makes things.",
  intro:
    "I research, script and run video content for YouTube and Instagram, and build small sites and automations on the side.",
  location: "Mumbai, India",
  status: "Currently exploring AI × Content × Systems",
  /** The illustrated portrait, shown by default. Empty renders the placeholder frame. */
  portrait: "/portrait-illustration.jpg",
  portraitAlt: "Illustrated portrait of Krish Patil",
  /** The real photograph, revealed on hover. Optional. */
  portraitPhoto: "/portrait-photo.jpg",
};

export const socials = [
  { label: "Email", href: "mailto:krrishp447@gmail.com", display: "krrishp447@gmail.com" },
  { label: "Résumé", href: "/resume.pdf", display: "Download PDF" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/krrish-patil-8619a9275/",
    display: "krrish-patil",
  },
  { label: "Instagram", href: "", display: "[ADD LINK]" },
] as const;

export const emailHref = socials[0].href;

/**
 * True for a [BRACKETED PLACEHOLDER] on the live site. Placeholders stay loud
 * while developing, as the content rule wants, but a visitor never meets one.
 */
export const hidden = (text: string) =>
  process.env.NODE_ENV === "production" && text.startsWith("[");

/**
 * Proof numbers, résumé-verified, except Ek Sur, which Krish updated in
 * December 2026 (the résumé PDF still says 300+).
 * Note: 400K+ is the verified view count, do not round it up to 500K.
 * Note: 3 years counts from the first content role (Dec 2023).
 */
export const stats = [
  { value: "400K+", label: "Views across YouTube & Instagram", note: "Across multiple handles" },
  { value: "₹1L+", label: "Cumulative conversion value", note: "On ₹50K+/mo Meta ad budgets" },
  { value: "5K+", label: "Subscribers on Ek Sur", note: "Devotional music on YouTube" },
  { value: "3", label: "Years in content", note: "Since December 2023" },
];

export const about = {
  heading: "Who is Krish?",
  paragraphs: [
    "I’m Krish.",
    "I work somewhere between content, research and technology.",
    "I started in December 2023 as a copywriter in the founder’s office at Ep.Log Media. Since then I’ve researched, scripted and run content for Gen S Life, going from intern to Content Manager.",
    "These days I’m more curious about what happens behind the content: how an idea gets researched, why people stop watching, and which parts of the job a machine can take over.",
    "I speak English, Hindi and Marathi.",
  ],
  rhythm: [
    "Sometimes I write.",
    "Sometimes I research.",
    "Sometimes I build.",
    "Sometimes I automate something that probably didn’t need to be automated.",
  ],
};

export const contact = {
  heading: "Have something interesting?",
  body: "If you’re growing a channel, researching something weird, or just want to talk about an idea, email me.",
};
