export type Offer = {
  id: string;
  title: string;
  description: string;
  meta: string;
  highlight?: boolean;
};

export const OFFERS: Offer[] = [
  {
    id: "morning-set",
    title: "Morning Coffee Set",
    description:
      "Any hot coffee paired with a fresh pastry — built for the early stretch of the road.",
    meta: "Daily · 7–10 AM",
  },
  {
    id: "evening-combo",
    title: "Evening Friends Combo",
    description: "Two signature drinks and a dessert to share, made for slower conversations.",
    meta: "Daily · After 6 PM",
    highlight: true,
  },
  {
    id: "drink-of-week",
    title: "Signature Drink of the Week",
    description: "A rotating spotlight on one of our house creations, priced to be discovered.",
    meta: "New every Monday",
  },
  {
    id: "member-perk",
    title: "Road Rewards Member Perk",
    description: "Members unlock a complimentary upgrade on their fourth visit of the month.",
    meta: "Road Rewards members only",
  },
];
