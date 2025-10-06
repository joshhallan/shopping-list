"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-blue-600 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link
          href="/"
          className="text-white text-2xl font-bold hover:text-gray-200 transition-colors"
        >
          Meal Planner
        </Link>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none"
          >
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex space-x-4 items-center">
          <Link
            href="/"
            className="text-white text-lg font-medium hover:text-gray-200 transition-colors"
          >
            Dashboard
          </Link>
          <a
            href="/add-plan"
            className="bg-white text-blue-600 font-semibold py-2 px-4 rounded-full shadow-md hover:bg-gray-100 transition-colors"
          >
            + New Plan
          </a>
          <a
            href="/shopping-list"
            className="bg-white text-blue-600 font-semibold py-2 px-4 rounded-full shadow-md hover:bg-gray-100 transition-colors"
          >
            Recipes
          </a>
          <a
            href="/shopping-list"
            className="bg-white text-blue-600 font-semibold py-2 px-4 rounded-full shadow-md hover:bg-gray-100 transition-colors"
          >
            Shopping list
          </a>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-white rounded-lg shadow-lg p-4 space-y-2">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="block text-black text-lg font-medium px-4 py-3 hover:bg-gray-100 transition-colors border-b border-black"
          >
            Dashboard
          </Link>
          <a
            href="/add-plan"
            onClick={() => setIsOpen(false)}
            className="block w-full text-black text-lg font-medium px-4 py-3 hover:bg-gray-100 transition-colors border-b border-black"
          >
            New Plan
          </a>
          <a
            href="/recipes"
            onClick={() => setIsOpen(false)}
            className="block w-full text-black text-lg font-medium px-4 py-3 hover:bg-gray-100 transition-colors border-b border-black"
          >
            Recipes
          </a>
          <a
            href="/shopping-list"
            className="bg-white text-blue-600 font-semibold py-2 px-4 rounded-full shadow-md hover:bg-gray-100 transition-colors"
          >
            Shopping list
          </a>
        </div>
      )}
    </nav>
  );
}
