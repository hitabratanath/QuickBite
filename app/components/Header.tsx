import Logo from "./icons/Logo";
import ArrowIcon from "./icons/ArrowIcon";
import LoginDrawer from "./LoginDrawer";

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Logo className="w-8 h-8 text-green-500" />
          <span className="text-xl font-bold text-gray-900">QuickBite</span>
        </div>

        {/* Navigation - hidden on mobile */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
            QuickBite Business
          </a>
          <a href="#" className="text-gray-700 hover:text-gray-900 font-medium">
            Partner with us
          </a>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex items-center gap-2 border border-gray-300 px-4 py-2 rounded-lg text-gray-700 hover:text-gray-900 hover:border-gray-400 font-medium transition-colors">
            Get the App
            <ArrowIcon className="w-4 h-4" />
          </button>
          <LoginDrawer>
            <button className="bg-gray-900 text-white px-5 py-2 rounded-lg hover:bg-gray-800 font-medium transition-colors">
              Sign in
            </button>
          </LoginDrawer>
        </div>
      </div>
    </header>
  );
}
