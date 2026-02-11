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

export const MENU_COVERS = {
  pizzeria:
    "https://images.unsplash.com/photo-1716237389072-354bcb7ab6d0?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
};
