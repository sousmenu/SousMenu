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