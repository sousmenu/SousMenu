import { label } from "framer-motion/client";
import {
  BookOpen,
  BottleWine,
  ChartBarStacked,
  HandPlatter,
  Leaf,
  ListPlus,
  Utensils,
} from "lucide-react";

export const ROUTES = [
  {
    label: "Menu",
    items: [{ label: "Menu", path: "menus", icon: BookOpen }],
  },
  {
    label: "Vendita",
    items: [
      { label: "Piatti", path: "dishes", icon: Utensils },
      { label: "Bevande", path: "drinks", icon: BottleWine },
      { label: "Servizi", path: "services", icon: HandPlatter },
      { label: "Supplementi", path: "extras", icon: ListPlus },
    ],
  },
  {
    label: "Configurazione",
    items: [
      { label: "Ingredienti", path: "ingredients", icon: Leaf },
      { label: "Categorie", path: "categories", icon: ChartBarStacked },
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
