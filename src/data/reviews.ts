export type Review = {
  id: string;
  name: string;
  quote: string;
  context: string;
};

export const REVIEWS: Review[] = [
  {
    id: "r1",
    name: "Layla H.",
    quote:
      "I came in for one coffee and stayed two hours. The lighting alone makes you slow down.",
    context: "Regular · Evening visits",
  },
  {
    id: "r2",
    name: "Karim T.",
    quote:
      "The Road Signature Latte is what got me in the door. The staff remembering my order is what brings me back.",
    context: "Weekly visitor",
  },
  {
    id: "r3",
    name: "Sara M.",
    quote:
      "I do most of my freelance work here now. Good wifi, better coffee, and nobody rushes you out.",
    context: "Works from Road Cafe",
  },
  {
    id: "r4",
    name: "Elie B.",
    quote:
      "Took my parents for dessert on a Friday night — the acoustic set made it feel like an occasion.",
    context: "Acoustic Night guest",
  },
  {
    id: "r5",
    name: "Nour A.",
    quote:
      "Consistently the best cappuccino foam I've had in the city. It's a small thing that says a lot.",
    context: "Morning regular",
  },
  {
    id: "r6",
    name: "Rami K.",
    quote:
      "Booked the corner table for a small team meeting — quiet enough to think, warm enough to relax.",
    context: "Local business owner",
  },
];
