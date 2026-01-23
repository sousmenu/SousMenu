import { BookOpen, Home, Leaf, Utensils } from "lucide-react";

export const ROUTES = [
  {
    label: "Generale",
    items: [{ label: "Home", href: "/", icon: Home }],
  },
  {
    label: "Gestione",
    items: [
      { label: "Menu", href: "/menus", icon: BookOpen },
      { label: "Piatti", href: "/dishes", icon: Utensils },
      { label: "Ingredienti", href: "/ingredients", icon: Leaf },
    ],
  },
];

export const ALLERGENS = [
  { code: "GLUTEN", label: "Glutine" },
  { code: "CRUSTACEANS", label: "Crostacei" },
  { code: "EGGS", label: "Uova" },
  { code: "FISH", label: "Pesce" },
  { code: "PEANUTS", label: "Arachidi" },
  { code: "SOY", label: "Soia" },
  { code: "MILK", label: "Latte e derivati" },
  { code: "NUTS", label: "Frutta a guscio" },
  { code: "CELERY", label: "Sedano" },
  { code: "MUSTARD", label: "Senape" },
  { code: "SESAME", label: "Sesamo" },
  { code: "SULPHITES", label: "Anidride solforosa e solfiti" },
  { code: "LUPIN", label: "Lupini" },
  { code: "MOLLUSCS", label: "Molluschi" }
] as const;

export const CATEGORIES = [
  { code: "VEGETABLES_GREENS", label: "Verdure e Ortaggi" },
  { code: "DAIRY_CHEESE", label: "Latticini e Formaggi" },
  { code: "MEAT", label: "Carne" },
  { code: "FISH_SEAFOOD", label: "Pesce e Frutti di Mare" },
  { code: "GRAINS_CEREALS", label: "Cereali e Derivati" },
  { code: "HERBS_SPICES", label: "Erbe e Spezie" },
  { code: "SAUCES_CONDIMENTS", label: "Salse e Condimenti" },
  { code: "FATS_OILS", label: "Grassi e Oli" },
  { code: "EGGS", label: "Uova" },
  { code: "NUTS_SEEDS", label: "Frutta Secca e Semi" }
] as const;