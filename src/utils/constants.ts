import {
  Bean,
  Beer,
  BookOpen,
  Carrot,
  ChartBarStacked,
  Egg,
  Fish,
  FlaskConical,
  HandPlatter,
  ListPlus,
  LucideIcon,
  Milk,
  Nut,
  Settings,
  Shell,
  Shrimp,
  Sprout,
  Utensils,
  Wheat,
} from "lucide-react";

export const ROUTES = [
  {
    label: "Menu",
    items: [
      { label: "Menu", path: "menus", icon: BookOpen },
      { label: "Categorie", path: "categories", icon: ChartBarStacked },
    ],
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
    items: [{ label: "Impostazioni", path: "settings", icon: Settings }],
  },
];

export const CATEGORY_TYPES = ["dish", "drink", "extra", "service"] as const;
export type CategoryType = (typeof CATEGORY_TYPES)[number];

export type Allergen = {
  label: string;
  icon: LucideIcon;
  color: string;
};
export const ALLERGENS: Record<string, Allergen> = {
  gluten: { label: "Glutine", icon: Wheat, color: "#F2A65A" },
  crustaceans: { label: "Crostacei", icon: Shrimp, color: "#E97F4A" },
  eggs: { label: "Uova", icon: Egg, color: "#C4A484" },
  fish: { label: "Pesce", icon: Fish, color: "#434E78" },
  peanuts: { label: "Arachidi", icon: Nut, color: "#B17F59" },
  soy: { label: "Soia", icon: Bean, color: "#729762" },
  milk: { label: "Latte e derivati", icon: Milk, color: "#5A9CB5" },
  nuts: { label: "Frutta a guscio", icon: Nut, color: "#DE8F5F" },
  celery: { label: "Sedano", icon: Carrot, color: "#597445" },
  mustard: { label: "Senape", icon: Sprout, color: "#E9B63B" },
  sesame: { label: "Sesamo", icon: Sprout, color: "#493628" },
  sulphites: {
    label: "Anidride solforosa e solfiti",
    icon: FlaskConical,
    color: "#2A528A",
  },
  lupin: { label: "Lupini", icon: Bean, color: "#DEAA79" },
  molluscs: { label: "Molluschi", icon: Shell, color: "#55AD9B" },
};
export type AllergenKey = keyof typeof ALLERGENS;
