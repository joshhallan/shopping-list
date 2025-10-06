"use client";

import React, { useState, useEffect } from "react";

// A simple type for a shopping list
interface MealDay {
  day: string;
  dinner: string;
  ingredients: string[];
}

// Placeholder data to be used for styling and development.
const STUB_MEAL_PLAN: MealDay[] = [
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

export default function Home() {
  // Correctly type the state to hold an array of MealDay objects
  const [mealPlan, setMealPlan] = useState<MealDay[]>([]);

  useEffect(() => {
    // This effect runs once after the component mounts
    // Set the state with the stub data here
    setMealPlan(STUB_MEAL_PLAN);
  }, []);

  const hasMealPlan = mealPlan.length > 0;

  return (
    <div className="container mx-auto p-4 flex flex-col min-h-[calc(100vh-8rem)]">
      {hasMealPlan ? (
        <div className="text-center w-full">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-6">
            Your Meal Plan
          </h1>
          {/* Loop through the mealPlan data to display meal cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mealPlan.map((meal, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md border border-gray-200 text-left"
              >
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  {meal.day}
                </h2>
                <h3 className="text-lg font-medium text-blue-600 mb-2">
                  {meal.dinner}
                </h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  {meal.ingredients.map((ingredient, i) => (
                    <li key={i}>{ingredient}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center p-8 bg-gray-100 rounded-lg shadow-inner">
          <h1 className="text-xl md:text-3xl font-semibold text-gray-700 mb-4">
            No Active Meal Plan
          </h1>
          <p className="text-md md:text-lg text-gray-600 mb-6">
            Please create a new meal plan to get started.
          </p>
          <a
            href="/add-plan"
            className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-blue-700 transition-colors text-lg"
          >
            Create a New Plan
          </a>
        </div>
      )}
    </div>
  );
}
