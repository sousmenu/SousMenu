import {
  Beer,
  BookOpen,
  ChartBarStacked,
  HandPlatter,
  ListPlus,
  Utensils,
} from "lucide-react";

export const ROUTES = [
  {
    label: "Menu",
    items: [{ label: "Menu", path: "menus", icon: BookOpen }],
  },
  {
    label: "Prodotti",
    items: [
      { label: "Piatti", path: "dishes", icon: Utensils },
      { label: "Bevande", path: "drinks", icon: Beer },
      { label: "Supplementi", path: "extras", icon: ListPlus },
      { label: "Servizi", path: "services", icon: HandPlatter },
    ],
  },
  {
    label: "Configurazione",
    items: [{ label: "Categorie", path: "categories", icon: ChartBarStacked }],
  },
];

export const CATEGORY_TYPES = ["dish", "drink", "extra", "service"] as const;
export type CategoryType = (typeof CATEGORY_TYPES)[number];

export const ALLERGENS = new Map<number, string>([
  [1, "Glutine"],
  [2, "Crostacei"],
  [3, "Uova"],
  [4, "Pesce"],
  [5, "Arachidi"],
  [6, "Soia"],
  [7, "Latte e derivati"],
  [8, "Frutta a guscio"],
  [9, "Sedano"],
  [10, "Senape"],
  [11, "Sesamo"],
  [12, "Anidride solforosa e solfiti"],
  [13, "Lupini"],
  [14, "Molluschi"],
]);