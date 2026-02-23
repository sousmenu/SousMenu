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

export const ALLERGENS = {
  gluten: { label: "Glutine" },
  crustaceans: { label: "Crostacei" },
  eggs: { label: "Uova" },
  fish: { label: "Pesce" },
  peanuts: { label: "Arachidi" },
  soy: { label: "Soia" },
  milk: { label: "Latte e derivati" },
  nuts: { label: "Frutta a guscio" },
  celery: { label: "Sedano" },
  mustard: { label: "Senape" },
  sesame: { label: "Sesamo" },
  sulphites: { label: "Anidride solforosa e solfiti" },
  lupin: { label: "Lupini" },
  molluscs: { label: "Molluschi" },
} as const;
export type AllergenKey = keyof typeof ALLERGENS;
