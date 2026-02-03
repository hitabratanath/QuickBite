"use client";

import { useState } from "react";
import Link from "next/link";
import SearchIcon from "../components/icons/SearchIcon";
import Logo from "../components/icons/Logo";
import cuisinesData from "@/app/data/cuisines.json";
import restaurantsData from "@/app/data/restaurants.json";

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");

  // Filter restaurants/dishes based on search query
  const searchResults = searchQuery.trim()
    ? restaurantsData.items.filter(
        (item) =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const hasSearchQuery = searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Green Header Section */}
      <div className="bg-gradient-to-b from-green-500 to-green-400 pb-16">
        {/* Top Navigation */}
        <header className="px-6 py-4">
          <div className="max-w-7xl mx-auto flex items-center gap-4">
            {/* Back Button + Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 text-white hover:opacity-80 transition-opacity"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M15 19l-7-7 7-7" />
              </svg>
              <Logo className="w-8 h-8" />
              <span className="text-xl font-bold">QuickBite</span>
            </Link>
          </div>
        </header>

        {/* Search Input */}
        <div className="px-6 mt-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 bg-white px-5 py-4 rounded-xl shadow-lg">
              <SearchIcon className="w-6 h-6 text-gray-400" />
              <input
                type="text"
                placeholder="Search for restaurants and food"
                className="flex-1 outline-none text-gray-700 placeholder-gray-400 text-lg"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {hasSearchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section - Gray/White Background */}
      <div className="px-6 py-12 -mt-4 bg-gray-50 rounded-t-3xl relative">
        <div className="max-w-4xl mx-auto">
          {/* Show Popular Cuisines when not searching */}
          {!hasSearchQuery && (
            <>
              <h2 className="text-xl font-bold text-gray-800 mb-8">
                Popular Cuisines
              </h2>

              {/* Cuisine Grid */}
              <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
                {cuisinesData.cuisines.map((cuisine) => (
                  <button
                    key={cuisine.name}
                    onClick={() => setSearchQuery(cuisine.name)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    {/* Circular Icon */}
                    <div
                      className={`w-16 h-16 md:w-20 md:h-20 rounded-full ${cuisine.color} flex items-center justify-center text-3xl md:text-4xl shadow-sm group-hover:shadow-md transition-shadow`}
                    >
                      {cuisine.emoji}
                    </div>
                    {/* Label */}
                    <span className="text-xs md:text-sm text-gray-700 text-center">
                      {cuisine.name}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Show Search Results when searching */}
          {hasSearchQuery && (
            <div className="space-y-2">
              {searchResults.length > 0 ? (
                searchResults.map((item) => (
                  <button
                    key={item.id}
                    className="w-full flex items-center gap-4 p-4 bg-white rounded-lg hover:shadow-md transition-shadow text-left"
                  >
                    {/* Image Placeholder */}
                    <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
                      {item.image}
                    </div>
                    {/* Details */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-500">{item.type}</p>
                    </div>
                  </button>
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-gray-500">
                    No results found for &quot;{searchQuery}&quot;
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
