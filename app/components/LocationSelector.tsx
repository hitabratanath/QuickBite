"use client";

import { useState, useRef, useEffect } from "react";
import LocationIcon from "./icons/LocationIcon";
import GpsIcon from "./icons/GpsIcon";
import SearchIcon from "./icons/SearchIcon";
import citiesData from "@/app/data/cities.json";

export default function LocationSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("Select Location");
  const [isDetecting, setIsDetecting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter cities based on search query
  const filteredCities = citiesData.cities.filter(
    (city) =>
      city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.state.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchQuery("");
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Detect location with reverse geocoding
  const detectLocation = async () => {
    setIsDetecting(true);

    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      setIsDetecting(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
            {
              headers: {
                "User-Agent": "QuickBite Demo App",
              },
            }
          );
          const data = await response.json();
          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            data.address.county ||
            "Current Location";
          setSelectedLocation(city);
        } catch {
          setSelectedLocation("Current Location");
        }

        setIsDetecting(false);
        setIsOpen(false);
      },
      () => {
        alert("Unable to detect location. Please enable location access.");
        setIsDetecting(false);
      }
    );
  };

  // Select a city from the list
  const selectCity = (cityName: string) => {
    setSelectedLocation(cityName);
    setIsOpen(false);
    setSearchQuery("");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg min-w-[220px] cursor-pointer hover:shadow-md transition-shadow"
      >
        <LocationIcon className="w-5 h-5 text-green-500" />
        <span className="text-gray-700 flex-1 text-left truncate">
          {isDetecting ? "Detecting..." : selectedLocation}
        </span>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden">
          {/* Search Input - Now at the top */}
          <div className="p-3 border-b border-gray-100">
            <div className="flex items-center gap-2 bg-gray-100 px-3 py-3 rounded-lg">
              <SearchIcon className="w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search for area, street name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400"
                autoFocus
              />
            </div>
          </div>

          {/* Detect Location Option */}
          <button
            onClick={detectLocation}
            disabled={isDetecting}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-green-50 transition-colors text-left border-b border-gray-100"
          >
            <GpsIcon className="w-5 h-5 text-green-500" />
            <div className="flex flex-col">
              <span className="text-green-600 font-medium">
                {isDetecting ? "Detecting..." : "Detect my location"}
              </span>
              <span className="text-gray-400 text-xs">Using GPS</span>
            </div>
          </button>

          {/* City List */}
          <div className="max-h-52 overflow-y-auto">
            {filteredCities.length > 0 ? (
              filteredCities.map((city) => (
                <button
                  key={city.name}
                  onClick={() => selectCity(city.name)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <LocationIcon className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">
                    {city.name}, {city.state}
                  </span>
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-gray-500 text-sm">
                No cities found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
