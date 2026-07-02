export type SignatureDrink = {
  id: string;
  name: string;
  description: string;
  notes: string;
  badge?: string;
  accent: string;
};

export const SIGNATURE_DRINKS: SignatureDrink[] = [
  {
    id: "road-signature-latte",
    name: "Road Signature Latte",
    description:
      "Our house blend pulled slow, folded into warm milk with a whisper of caramel — the drink Road Cafe is known for.",
    notes: "Espresso · Steamed milk · Caramel",
    badge: "Signature",
    accent: "#c9a06a",
  },
  {
    id: "midnight-mocha",
    name: "Midnight Mocha",
    description:
      "Dark chocolate melted into a double espresso, finished with a dusting of cocoa for evenings that run late.",
    notes: "Espresso · Dark cocoa · Steamed milk",
    badge: "Best Seller",
    accent: "#8a5a3b",
  },
  {
    id: "cream-route-cappuccino",
    name: "Cream Route Cappuccino",
    description:
      "An extra-thick foam poured with patience, finished with toasted cinnamon for a rounder, warmer sip.",
    notes: "Espresso · Milk foam · Cinnamon",
    badge: "Signature",
    accent: "#e7d3ad",
  },
  {
    id: "caramel-mile-macchiato",
    name: "Caramel Mile Macchiato",
    description:
      "Espresso marked with silky vanilla milk and ribboned caramel — bold at the top, sweet at the base.",
    notes: "Espresso · Vanilla milk · Caramel",
    badge: "New",
    accent: "#b9793f",
  },
  {
    id: "iced-vanilla-road",
    name: "Iced Vanilla Road",
    description:
      "Cold-brewed for eighteen hours, layered over vanilla bean syrup and oat milk — smooth all the way down.",
    notes: "Cold brew · Vanilla bean · Oat milk",
    badge: "Signature",
    accent: "#d8b892",
  },
];
