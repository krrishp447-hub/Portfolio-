/** Chapters of the archive. Drives both the navigation and the section headers. */
export const sections = [
  { id: "work", num: "01", label: "Work" },
  { id: "me", num: "02", label: "Me" },
  { id: "build", num: "03", label: "Build" },
  { id: "brain", num: "04", label: "Brain" },
  { id: "now", num: "05", label: "Now" },
  { id: "contact", num: "06", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
