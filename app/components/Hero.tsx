import Link from "next/link";
import SearchIcon from "./icons/SearchIcon";
import LocationSelector from "./LocationSelector";

export default function Hero() {
  return (
    <section className="bg-green-500 py-16 pb-32 px-6 relative overflow-hidden">
      {/* Watermark Food Icons - Scattered in background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none overflow-hidden">
        {/* Left side watermarks */}
        <span className="absolute left-[5%] top-[10%] text-8xl transform -rotate-12">🍕</span>
        <span className="absolute left-[2%] top-[50%] text-7xl transform rotate-6">🍔</span>
        <span className="absolute left-[10%] bottom-[15%] text-9xl transform -rotate-6">🥗</span>
        <span className="absolute left-[15%] top-[30%] text-6xl transform rotate-12">🌮</span>

        {/* Right side watermarks */}
        <span className="absolute right-[5%] top-[15%] text-8xl transform rotate-12">🍣</span>
        <span className="absolute right-[2%] top-[55%] text-7xl transform -rotate-6">🍜</span>
        <span className="absolute right-[10%] bottom-[10%] text-9xl transform rotate-6">🍛</span>
        <span className="absolute right-[15%] top-[35%] text-6xl transform -rotate-12">🥟</span>

        {/* Center scattered (subtle) */}
        <span className="absolute left-[30%] top-[5%] text-6xl transform rotate-45">🍰</span>
        <span className="absolute right-[30%] bottom-[5%] text-6xl transform -rotate-45">☕</span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-white max-w-xl mx-auto leading-tight text-center">
          Order food & groceries. Discover best restaurants. QuickBite it!
        </h1>

        {/* Search Row */}
        <div className="flex flex-col md:flex-row gap-4 mt-10 max-w-4xl justify-center mx-auto">
          {/* Location Selector */}
          <LocationSelector />

          {/* Search Input - Links to search page */}
          <Link
            href="/search"
            className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg flex-1 hover:shadow-md transition-shadow cursor-pointer"
          >
            <span className="flex-1 text-gray-400">Search for restaurant, item or more</span>
            <SearchIcon className="w-5 h-5 text-gray-400" />
          </Link>
        </div>
      </div>
    </section>
  );
}
