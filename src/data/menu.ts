export type MenuItem = {
  name: string;
  description: string;
  price?: string;
  tag?: "Signature" | "New" | "Best Seller";
};

export type MenuCategory = {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "hot-coffee",
    title: "Hot Coffee",
    subtitle: "Slow-pulled, always crafted to order",
    items: [
      {
        name: "Espresso Drift",
        description: "A dense, dark shot with notes of cocoa and toasted hazelnut.",
        price: "$3.5",
      },
      {
        name: "Classic Cappuccino",
        description: "Velvet-textured milk foam over a bold double shot.",
        price: "$4.5",
        tag: "Best Seller",
      },
      {
        name: "Road Signature Latte",
        description: "House-roasted espresso, warm milk, a whisper of caramel.",
        price: "$5",
        tag: "Signature",
      },
      {
        name: "Flat White",
        description: "Micro-foam poured tight over a short, intense espresso.",
        price: "$4.5",
      },
    ],
  },
  {
    id: "cold-coffee",
    title: "Cold Coffee",
    subtitle: "Slow mornings, cooled down",
    items: [
      {
        name: "Iced Vanilla Road",
        description: "Cold-brewed espresso, vanilla bean syrup, oat milk over ice.",
        price: "$5.5",
        tag: "Signature",
      },
      {
        name: "Iced Caramel Road",
        description: "Bold cold brew layered with caramel and a whisper of sea salt.",
        price: "$5.5",
        tag: "Best Seller",
      },
      {
        name: "Cold Brew Classic",
        description: "Steeped eighteen hours for a smooth, low-acid finish.",
        price: "$4.5",
      },
      {
        name: "Iced Spanish Latte",
        description: "Espresso, condensed milk, cold milk — sweet and rounded.",
        price: "$5",
        tag: "New",
      },
    ],
  },
  {
    id: "signature-drinks",
    title: "Signature Drinks",
    subtitle: "Only found on this road",
    items: [
      {
        name: "Midnight Mocha",
        description: "Dark chocolate, double espresso, steamed milk, cocoa dust.",
        price: "$5.5",
        tag: "Signature",
      },
      {
        name: "Cream Route Cappuccino",
        description: "Extra-thick foam, a slow pour, toasted cinnamon finish.",
        price: "$5",
        tag: "Signature",
      },
      {
        name: "Caramel Mile Macchiato",
        description: "Espresso marked with caramel and warm vanilla milk.",
        price: "$5.5",
        tag: "Signature",
      },
    ],
  },
  {
    id: "tea",
    title: "Tea & Non-Coffee",
    subtitle: "For the ones taking it slow",
    items: [
      {
        name: "Amber Chai Latte",
        description: "Warm spice, steamed milk, a soft honey finish.",
        price: "$4.5",
      },
      {
        name: "Moroccan Mint Tea",
        description: "Fresh mint steeped long, served warm and fragrant.",
        price: "$4",
      },
      {
        name: "Golden Hour Matcha",
        description: "Ceremonial matcha, warm oat milk, a touch of honey.",
        price: "$5",
        tag: "New",
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    subtitle: "Baked to slow the day down",
    items: [
      {
        name: "Dark Chocolate Fondant",
        description: "Warm centre, vanilla bean cream, sea salt flakes.",
        price: "$6.5",
        tag: "Best Seller",
      },
      {
        name: "Caramel Basque Cheesecake",
        description: "Burnt-top, creamy centre, a deep caramel finish.",
        price: "$6",
      },
      {
        name: "Pistachio Tiramisu",
        description: "Espresso-soaked layers, mascarpone, crushed pistachio.",
        price: "$6.5",
        tag: "New",
      },
    ],
  },
  {
    id: "pastries",
    title: "Pastries",
    subtitle: "Fresh from the morning batch",
    items: [
      {
        name: "Chocolate Croissant",
        description: "Butter-laminated dough, dark chocolate batons.",
        price: "$3.5",
        tag: "Best Seller",
      },
      {
        name: "Almond Kouign-Amann",
        description: "Caramelised layers, toasted almond, flaky crust.",
        price: "$4",
      },
      {
        name: "Cardamom Bun",
        description: "Soft-baked, spiced, brushed with honey glaze.",
        price: "$3.5",
      },
    ],
  },
  {
    id: "light-bites",
    title: "Light Bites",
    subtitle: "For the road between meetings",
    items: [
      {
        name: "Roadside Avocado Toast",
        description: "Sourdough, smashed avocado, chili oil, soft egg.",
        price: "$7.5",
      },
      {
        name: "Turkey & Brie Panini",
        description: "Warm pressed sourdough, cranberry fig jam.",
        price: "$8",
      },
      {
        name: "Halloumi Grain Bowl",
        description: "Grilled halloumi, quinoa, roasted vegetables, tahini.",
        price: "$8.5",
        tag: "New",
      },
    ],
  },
];
