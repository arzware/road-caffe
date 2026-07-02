export type GalleryItem = {
  id: string;
  alt: string;
  caption: string;
  size: "large" | "medium" | "small";
  tone: string;
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    alt: "Warm amber light over the Road Cafe counter at dusk",
    caption: "The counter, just after golden hour",
    size: "large",
    tone: "linear-gradient(135deg,#3a2417,#181008)",
  },
  {
    id: "g2",
    alt: "Close-up of latte art in a ceramic cup",
    caption: "Poured, not rushed",
    size: "medium",
    tone: "linear-gradient(135deg,#6b4326,#241608)",
  },
  {
    id: "g3",
    alt: "Guests seated near the window in soft evening light",
    caption: "Where regulars sit",
    size: "medium",
    tone: "linear-gradient(135deg,#4a2e19,#150d06)",
  },
  {
    id: "g4",
    alt: "Fresh pastries arranged on a warm wooden tray",
    caption: "The morning batch",
    size: "small",
    tone: "linear-gradient(135deg,#8a5a34,#2b1b0d)",
  },
  {
    id: "g5",
    alt: "Steam rising from a cup in dim cinematic lighting",
    caption: "A minute to breathe",
    size: "small",
    tone: "linear-gradient(135deg,#5a3a22,#120b06)",
  },
  {
    id: "g6",
    alt: "Textured close-up of roasted coffee beans",
    caption: "Roasted in small batches",
    size: "medium",
    tone: "linear-gradient(135deg,#3c2414,#0f0904)",
  },
  {
    id: "g7",
    alt: "Interior of Road Cafe glowing warm at night",
    caption: "Road Cafe after dark",
    size: "large",
    tone: "linear-gradient(135deg,#33210f,#0c0704)",
  },
];
