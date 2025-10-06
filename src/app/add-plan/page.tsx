"use client";

import React, { useState } from "react";

// Helper function to format date strings for display
const formatDate = (date: Date): string => {
  const options: Intl.DateTimeFormatOptions = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return date.toLocaleDateString("en-GB", options);
};

// DayInput Component - Now defined in the same file
interface DayInputProps {
  day: string;
}

const DayInput: React.FC<DayInputProps> = ({ day }) => {
  const [dinner, setDinner] = useState("");
  const [ingredients, setIngredients] = useState<string[]>([""]);

  const handleIngredientChange = (index: number, value: string) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = value;
    setIngredients(newIngredients);
  };

  const addIngredient = () => {
    setIngredients([...ingredients, ""]);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">{day}</h2>

      {/* Dinner Input */}
      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-1">Dinner:</label>
        <input
          type="text"
          value={dinner}
          onChange={(e) => setDinner(e.target.value)}
          placeholder="e.g., Spaghetti Bolognese"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        />
      </div>

      {/* Ingredients List */}
      <div className="mb-4">
        <label className="block text-gray-700 font-medium mb-1">
          Ingredients:
        </label>
        {ingredients.map((ingredient, index) => (
          <div key={index} className="flex items-center mb-2">
            <input
              type="text"
              value={ingredient}
              onChange={(e) => handleIngredientChange(index, e.target.value)}
              placeholder="e.g., 500g pasta"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            />
          </div>
        ))}
        <button
          onClick={addIngredient}
          className="text-blue-600 font-semibold mt-2 hover:underline"
        >
          + Add Ingredient
        </button>
      </div>
    </div>
  );
};

// Main Page Component
export default function AddPlanPage() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [planDays, setPlanDays] = useState<string[]>([]);
  const [miscItems, setMiscItems] = useState<string[]>([""]);
  const [error, setError] = useState("");

  const handleMiscItemChange = (index: number, value: string) => {
    const newItems = [...miscItems];
    newItems[index] = value;
    setMiscItems(newItems);
  };

  const addMiscItem = () => {
    setMiscItems([...miscItems, ""]);
  };

  const handleGenerate = () => {
    setError(""); // Clear any previous errors
    if (!startDate || !endDate) {
      setError("Please select both a start and end date.");
      return;
    } else if (new Date(startDate) > new Date(endDate)) {
      setError("Start date must be before end date.");
      return;
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = [];
    const currentDate = new Date(start);

    while (currentDate <= end) {
      days.push(formatDate(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    setPlanDays(days);
  };

  return (
    <main className="container mx-auto p-4">
      {/* Error message */}
      {error && (
        <div
          className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl relative mb-8 text-center"
          role="alert"
        >
          <span className="block sm:inline">{error}</span>
        </div>
      )}

      {/* Date Picker Card */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 mb-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 md:space-x-4">
        <h1 className="text-xl md:text-2xl font-semibold text-gray-800 flex-shrink-0">
          Select Date Range
        </h1>
        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 w-full md:w-auto">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          />
          <span className="text-gray-500 font-medium">to</span>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
          />
        </div>
        <button
          onClick={handleGenerate}
          className="w-full md:w-auto bg-blue-600 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        >
          Generate
        </button>
      </div>

      {/* Miscellaneous Items Card */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 mb-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Miscellaneous Items
        </h2>
        <p className="text-gray-600 text-sm mb-4">
          Add other items to your list
        </p>
        <div>
          {miscItems.map((item, index) => (
            <div key={index} className="flex items-center mb-2">
              <input
                type="text"
                value={item}
                onChange={(e) => handleMiscItemChange(index, e.target.value)}
                placeholder="e.g., bread, milk, eggs"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors"
              />
            </div>
          ))}
          <button
            onClick={addMiscItem}
            className="text-purple-600 font-semibold mt-2 hover:underline"
          >
            + Add Another Item
          </button>
        </div>
      </div>

      <h2 className="text-3xl font-bold text-center my-6 text-black">
        Create Meal Plan
      </h2>

      {/* Day Input Components - Now dynamically generated */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {planDays.map((day) => (
          <DayInput key={day} day={day} />
        ))}
      </div>

      <div className="flex justify-center my-8">
        <button className="bg-green-600 text-white font-bold py-2 px-6 rounded-full shadow-lg hover:bg-green-700 transition-colors">
          Save Plan
        </button>
      </div>
    </main>
  );
}
