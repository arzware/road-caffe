export type Event = {
  id: string;
  title: string;
  date: string;
  description: string;
};

export const EVENTS: Event[] = [
  {
    id: "acoustic-night",
    title: "Acoustic Night",
    date: "Every Friday · 8 PM",
    description: "Local musicians play low and warm while the espresso machine keeps humming.",
  },
  {
    id: "coffee-tasting",
    title: "Coffee Tasting Evening",
    date: "First Thursday of the month",
    description: "A guided cupping through our current roasts, hosted by our head barista.",
  },
  {
    id: "open-mic",
    title: "Open Mic Road Session",
    date: "Last Saturday of the month",
    description: "Poetry, stories, and songs — the mic is open, the counter stays warm.",
  },
  {
    id: "seasonal-launch",
    title: "Seasonal Dessert Launch",
    date: "Quarterly",
    description: "New pastries and desserts introduced with a tasting evening for regulars.",
  },
];
