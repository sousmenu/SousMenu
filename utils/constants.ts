import { BookOpen, Home, Leaf, Utensils } from "lucide-react";
import { Dish, Ingredient, Menu } from "./types";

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
  { code: "MOLLUSCS", label: "Molluschi" },
] as const;

export const INGREDIENT_CATEGORIES = [
  { code: "VEGETABLES_GREENS", label: "Verdure e Ortaggi" },
  { code: "DAIRY_CHEESE", label: "Latticini e Formaggi" },
  { code: "MEAT", label: "Carne" },
  { code: "FISH_SEAFOOD", label: "Pesce e Frutti di Mare" },
  { code: "GRAINS_CEREALS", label: "Cereali e Derivati" },
  { code: "HERBS_SPICES", label: "Erbe e Spezie" },
  { code: "SAUCES_CONDIMENTS", label: "Salse e Condimenti" },
  { code: "FATS_OILS", label: "Grassi e Oli" },
  { code: "EGGS", label: "Uova" },
  { code: "NUTS_SEEDS", label: "Frutta Secca e Semi" },
] as const;

export const DISH_CATEGORIES = [
  { code: "STARTER", label: "Antipasto" },
  { code: "FIRST_COURSE", label: "Primo" },
  { code: "SECOND_COURSE", label: "Secondo" },
  { code: "SIDE_DISH", label: "Contorno" },
  { code: "DESSERT", label: "Dessert" },
  { code: "BEVERAGE", label: "Bevanda" },
  { code: "PIZZA", label: "Pizza" },
];

// Dummy data for development and testing purposes
export const DUMMY_INGREDIENTS: Ingredient[] = [
  {
    _id: "1",
    name: "Pomodoro",
    category: "VEGETABLES_GREENS",
    allergens: "-",
    status: "available",
  },
  {
    _id: "2",
    name: "Mozzarella",
    category: "DAIRY_CHEESE",
    allergens: "MILK",
    status: "available",
  },
  {
    _id: "3",
    name: "Basilico",
    category: "HERBS_SPICES",
    allergens: "-",
    status: "available",
  },
  {
    _id: "4",
    name: "Farina",
    category: "GRAINS_CEREALS",
    allergens: "GLUTEN",
    status: "available",
  },
  {
    _id: "5",
    name: "Olio d'oliva",
    category: "FATS_OILS",
    allergens: "-",
    status: "available",
  },
  {
    _id: "6",
    name: "Parmigiano Reggiano",
    category: "DAIRY_CHEESE",
    allergens: "MILK",
    status: "available",
  },
  {
    _id: "7",
    name: "Salmone",
    category: "FISH_SEAFOOD",
    allergens: "FISH",
    status: "available",
  },
  {
    _id: "8",
    name: "Rucola",
    category: "VEGETABLES_GREENS",
    allergens: "-",
    status: "available",
  },
  {
    _id: "9",
    name: "Prosciutto Crudo",
    category: "MEAT",
    allergens: "-",
    status: "available",
  },
  {
    _id: "10",
    name: "Funghi Porcini",
    category: "VEGETABLES_GREENS",
    allergens: "-",
    status: "available",
  },
  {
    _id: "11",
    name: "Gorgonzola",
    category: "DAIRY_CHEESE",
    allergens: "MILK",
    status: "available",
  },
  {
    _id: "12",
    name: "Mascarpone",
    category: "DAIRY_CHEESE",
    allergens: "MILK",
    status: "available",
  },
  {
    _id: "13",
    name: "Uova",
    category: "EGGS",
    allergens: "EGGS",
    status: "available",
  },
  {
    _id: "14",
    name: "Caffè",
    category: "SAUCES_CONDIMENTS",
    allergens: "-",
    status: "available",
  },
  {
    _id: "15",
    name: "Cioccolato Fondente",
    category: "SAUCES_CONDIMENTS",
    allergens: "MILK",
    status: "available",
  },
];

export const DUMMY_DISHES: Dish[] = [
  {
    id: "1",
    name: "Margherita",
    ingredients: [
      DUMMY_INGREDIENTS[0],
      DUMMY_INGREDIENTS[1],
      DUMMY_INGREDIENTS[2],
    ],
    category: "PIZZA",
    price: 8.5,
    status: "available",
  },
  {
    id: "2",
    name: "Quattro Formaggi",
    ingredients: [
      DUMMY_INGREDIENTS[1],
      DUMMY_INGREDIENTS[5],
      DUMMY_INGREDIENTS[10],
      DUMMY_INGREDIENTS[3],
    ],
    category: "PIZZA",
    price: 10.0,
    status: "available",
  },
  {
    id: "3",
    name: "Pane e Olio",
    ingredients: [DUMMY_INGREDIENTS[3], DUMMY_INGREDIENTS[4]],
    category: "SIDE_DISH",
    price: 5.0,
    status: "available",
  },
  {
    id: "4",
    name: "Pizza Salmone e Rucola",
    ingredients: [
      DUMMY_INGREDIENTS[0],
      DUMMY_INGREDIENTS[1],
      DUMMY_INGREDIENTS[6],
      DUMMY_INGREDIENTS[7],
    ],
    category: "PIZZA",
    price: 12.5,
    status: "available",
  },
  {
    id: "5",
    name: "Pizza Prosciutto e Funghi",
    ingredients: [
      DUMMY_INGREDIENTS[0],
      DUMMY_INGREDIENTS[1],
      DUMMY_INGREDIENTS[8],
      DUMMY_INGREDIENTS[9],
    ],
    category: "PIZZA",
    price: 11.0,
    status: "available",
  },
  {
    id: "6",
    name: "Tiramisù",
    ingredients: [
      DUMMY_INGREDIENTS[11],
      DUMMY_INGREDIENTS[12],
      DUMMY_INGREDIENTS[13],
      DUMMY_INGREDIENTS[14],
    ],
    category: "DESSERT",
    price: 6.5,
    status: "available",
  },
  {
    id: "7",
    name: "Profiterole al Cioccolato",
    ingredients: [
      DUMMY_INGREDIENTS[3],
      DUMMY_INGREDIENTS[12],
      DUMMY_INGREDIENTS[14],
    ],
    category: "DESSERT",
    price: 7.0,
    status: "available",
  },
];

export const DUMMY_MENUS: Menu[] = [
  {
    id: "1",
    name: "Pizze Classiche",
    dishes: [DUMMY_DISHES[0], DUMMY_DISHES[1], DUMMY_DISHES[2]],
    status: "available",
  },
  {
    id: "2",
    name: "Pizze Speciali",
    dishes: [DUMMY_DISHES[3], DUMMY_DISHES[4]],
    status: "available",
  },
  {
    id: "3",
    name: "Dolci",
    dishes: [DUMMY_DISHES[5], DUMMY_DISHES[6]],
    status: "available",
  },
];
