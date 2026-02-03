import SearchIcon from "./icons/SearchIcon";
import LocationSelector from "./LocationSelector";

export default function Hero() {
  return (
    <section className="bg-green-500 py-16 pb-32 px-6 relative overflow-x-clip">
      {/* Decorative elements - simplified for demo */}
      <div className="absolute left-0 top-0 w-32 h-32 bg-green-400/30 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute right-0 bottom-0 w-48 h-48 bg-green-400/30 rounded-full translate-x-1/4 translate-y-1/4" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-white max-w-xl mx-auto leading-tight text-center">
          Order food & groceries. Discover best restaurants. QuickBite it!
        </h1>

        {/* Search Row */}
        <div className="flex flex-col md:flex-row gap-4 mt-10 max-w-4xl justify-center mx-auto">
          {/* Location Selector */}
          <LocationSelector />

          {/* Search Input */}
          <div className="flex items-center gap-3 bg-white px-4 py-3 rounded-lg flex-1 hover:shadow-md transition-shadow">
            <input
              type="text"
              placeholder="Search for restaurant, item or more"
              className="flex-1 outline-none text-gray-700 placeholder-gray-400 bg-transparent"
              readOnly
            />
            <SearchIcon className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>
    </section>
  );
}
