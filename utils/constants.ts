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
  gluten: { label: "Glutine", icon: Wheat, color: "#FFAA00" },
  crustaceans: { label: "Crostacei", icon: Shrimp, color: "#F16D34" },
  eggs: { label: "Uova", icon: Egg, color: "#C1856D" },
  fish: { label: "Pesce", icon: Fish, color: "#1C4D8D" },
  peanuts: { label: "Arachidi", icon: Nut, color: "#6E5034" },
  soy: { label: "Soia", icon: Bean, color: "#628141" },
  milk: { label: "Latte e derivati", icon: Milk, color: "#0992C2" },
  nuts: { label: "Frutta a guscio", icon: Nut, color: "#B6771D" },
  celery: { label: "Sedano", icon: Carrot, color: "#005F02" },
  mustard: { label: "Senape", icon: Sprout, color: "#E2852E" },
  sesame: { label: "Sesamo", icon: Sprout, color: "#562F00" },
  sulphites: {
    label: "Anidride solforosa e solfiti",
    icon: FlaskConical,
    color: "#355872",
  },
  lupin: { label: "Lupini", icon: Bean, color: "#FFA240" },
  molluscs: { label: "Molluschi", icon: Shell, color: "#47A992" },
};
export type AllergenKey = keyof typeof ALLERGENS;
