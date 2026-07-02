export type BestSeller = {
  id: string;
  name: string;
  description: string;
  label: "Most Loved" | "Customer Favorite" | "Road Cafe Pick";
};

export const BEST_SELLERS: BestSeller[] = [
  {
    id: "road-signature-latte",
    name: "Road Signature Latte",
    description: "The drink most first-time visitors leave craving on their second visit.",
    label: "Most Loved",
  },
  {
    id: "chocolate-croissant",
    name: "Chocolate Croissant",
    description: "Butter-laminated and baked every morning — usually gone by noon.",
    label: "Customer Favorite",
  },
  {
    id: "iced-caramel-road",
    name: "Iced Caramel Road",
    description: "Our cold brew, dressed for the warmer months. A regular's order.",
    label: "Road Cafe Pick",
  },
  {
    id: "classic-cappuccino",
    name: "Classic Cappuccino",
    description: "Simple, precise, and consistently the most-ordered cup on the menu.",
    label: "Most Loved",
  },
];
