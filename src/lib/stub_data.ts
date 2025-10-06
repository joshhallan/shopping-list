// This file contains placeholder data to be used for styling and development.
// It can be replaced with real data from a database once the backend is implemented.

export interface MealDay {
  day: string;
  dinner: string;
  ingredients: string[];
}

// A simple type for a shopping list
type ShoppingList = string[];

export const STUB_MEAL_PLAN: MealDay[] = [
  {
    day: "Monday, October 26, 2025",
    dinner: "Spaghetti Bolognese",
    ingredients: [
      "500g spaghetti",
      "400g ground beef",
      "2 cans chopped tomatoes",
      "1 onion",
      "2 cloves garlic",
    ],
  },
  {
    day: "Tuesday, October 27, 2025",
    dinner: "Chicken Stir-fry",
    ingredients: [
      "2 chicken breasts",
      "1 head broccoli",
      "1 red bell pepper",
      "1 packet stir-fry sauce",
      "100g rice",
    ],
  },
  {
    day: "Wednesday, October 28, 2025",
    dinner: "Tacos",
    ingredients: [
      "1 pack taco shells",
      "300g ground beef",
      "1 pack taco seasoning",
      "1 lettuce",
      "1 tomato",
      "1 red onion",
      "1 tub sour cream",
    ],
  },
];

export const STUB_MISC_ITEMS: ShoppingList = [
  "Bread",
  "Milk",
  "Eggs",
  "Toilet paper",
];

export const STUB_SHOPPING_LIST: ShoppingList = [
  ...new Set([ // Use a Set to remove duplicate items
    "500g spaghetti",
    "400g ground beef",
    "2 cans chopped tomatoes",
    "1 onion",
    "2 cloves garlic",
    "2 chicken breasts",
    "1 head broccoli",
    "1 red bell pepper",
    "1 packet stir-fry sauce",
    "100g rice",
    "1 pack taco shells",
    "300g ground beef",
    "1 pack taco seasoning",
    "1 lettuce",
    "1 tomato",
    "1 red onion",
    "1 tub sour cream",
    ...STUB_MISC_ITEMS,
  ]),
];
