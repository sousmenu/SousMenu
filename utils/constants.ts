import { BookOpen, Home, Leaf, Utensils } from "lucide-react";

export const ROUTES = [
  {
    label: "Generale",
    items: [{ label: "Home", href: "/dashboard", icon: Home }],
  },
  {
    label: "Gestione",
    items: [
      { label: "Menu", href: "/dashboard/menus", icon: BookOpen },
      { label: "Piatti", href: "/dashboard/dishes", icon: Utensils },
      { label: "Ingredienti", href: "/dashboard/ingredients", icon: Leaf },
    ],
  },
];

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

export const INGREDIENT_CATEGORIES = new Map<string, string>([
  ["VEGETABLES_GREENS", "Verdure e Ortaggi"],
  ["DAIRY_CHEESE", "Latticini e Formaggi"],
  ["MEAT", "Carne"],
  ["FISH_SEAFOOD", "Pesce e Frutti di Mare"],
  ["GRAINS_CEREALS", "Cereali e Derivati"],
  ["HERBS_SPICES", "Erbe e Spezie"],
  ["SAUCES_CONDIMENTS", "Salse e Condimenti"],
  ["FATS_OILS", "Grassi e Oli"],
  ["EGGS", "Uova"],
  ["NUTS_SEEDS", "Frutta Secca e Semi"],
]);
