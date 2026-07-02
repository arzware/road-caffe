export type CareerRole = {
  id: string;
  title: string;
  type: string;
};

export const CAREER_ROLES: CareerRole[] = [
  { id: "barista", title: "Barista", type: "Full-time / Part-time" },
  { id: "waiter", title: "Waiter / Waitress", type: "Full-time / Part-time" },
  { id: "kitchen", title: "Kitchen Support", type: "Full-time" },
  { id: "social", title: "Social Media Coordinator", type: "Part-time" },
];
